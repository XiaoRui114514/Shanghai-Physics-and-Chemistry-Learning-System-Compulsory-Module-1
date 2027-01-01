// The private account worker owns cookies and credentials. Science data lives in a separate D1.
const reply = (body, status = 200) => Response.json(body, {
  status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
})
const fail = (message, status) => reply({ message }, status)
const unavailable = () => fail('账号服务暂不可用，本机学习可继续。', 503)
const record = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const question = /^[PC]\d{2}-\d+$/
const topic = /^[PC]\d{2}$/
function valid(data) {
  if (!record(data) || data.v !== 1 || !record(data.logs) || !record(data.errors) || !record(data.cards)) return false
  if (Object.keys(data).some(k => !['v','logs','errors','cards','draft','last','free','done','theme','subject'].includes(k))) return false
  for (const [id, logs] of Object.entries(data.logs)) {
    if (!question.test(id) || !Array.isArray(logs) || !logs.length) return false
    for (const x of logs) {
      if (!record(x) || !Number.isFinite(x.t) || ![true,false,null].includes(x.ok) ||
        ![x.a,x.part,x.reason].every(v => typeof v === 'string') ||
        Object.keys(x).some(k => !['t','a','ok','part','reason','forId','guess','help','selfRated'].includes(k)) ||
        ('forId' in x && (typeof x.forId !== 'string' || !question.test(x.forId))) ||
        ['guess','help','selfRated'].some(k => k in x && typeof x[k] !== 'boolean')) return false
    }
  }
  return Object.entries(data.errors).every(([id,x]) => Object.hasOwn(data.logs,id) && record(x) &&
    Number.isFinite(x.due) && [0,1,2].includes(x.state) && Object.keys(x).length === 2) &&
    Object.entries(data.cards).every(([id,x]) => topic.test(id) && record(x) &&
      Number.isFinite(x.due) && Number.isInteger(x.n) && Object.keys(x).length === 2)
}

async function sync(request, db, id) {
  if (!id) return fail('请先登录。', 401)
  if (request.headers.get('X-Account-ID') !== id)
    return reply({ error: 'account_changed', message: '账号已切换，请刷新。' }, 409)
  async function read(conflict = false) {
    const row = await db.prepare('SELECT revision,data,updated_at FROM science_records WHERE account_id=?').bind(id).first()
    return reply({
      ...(conflict ? {error:'conflict'} : {}),
      revision: row?.revision ?? 0, data: row ? JSON.parse(row.data) : null, updatedAt: row?.updated_at ?? null,
    }, conflict ? 409 : 200)
  }
  if (request.method === 'GET') return read()
  if (request.method !== 'PUT') return fail('不支持此操作', 405)
  const limit = 1024 * 1024
  if (Number(request.headers.get('Content-Length')) > limit) return fail('记录超过 1 MiB，请导出本机备份。',413)
  const body = await request.arrayBuffer()
  if (body.byteLength > limit) return fail('记录超过 1 MiB，请导出本机备份。',413)
  let value
  try { value = JSON.parse(new TextDecoder().decode(body)) } catch { return fail('记录格式错误',400) }
  const { baseRevision, data } = value || {}
  if (!Number.isSafeInteger(baseRevision) || baseRevision < 0 || !valid(data)) return fail('记录格式错误',400)
  const { logs, errors, cards } = data
  const raw = JSON.stringify({ v:1, logs, errors, cards, done:{}, draft:{}, last:{}, free:{}, subject:'C', theme:'auto' })
  const now = Date.now()
  const write = baseRevision === 0
    ? db.prepare('INSERT INTO science_records(account_id,revision,data,updated_at) VALUES(?,1,?,?) ON CONFLICT DO NOTHING RETURNING revision').bind(id,raw,now)
    : db.prepare('UPDATE science_records SET revision=revision+1,data=?,updated_at=? WHERE account_id=? AND revision=? RETURNING revision').bind(raw,now,id,baseRevision)
  const updated = await write.first()
  return updated ? reply({ revision:updated.revision, updatedAt:now }) : read(true)
}

export async function onRequest({ request, env }) {
  const { origin, pathname } = new URL(request.url)
  const isSync = pathname === '/api/sync/science'
  if (!isSync && !/^\/api\/auth\/(me|register|login|recover|logout)$/.test(pathname)) return fail('接口不存在',404)
  const from = request.headers.get('Origin')
  if ((from && from !== origin) || (request.method !== 'GET' && from !== origin) ||
      request.headers.get('Sec-Fetch-Site') === 'cross-site') return fail('请求来源不匹配',403)
  if (!env.LEARNING_SYNC || !env.SCIENCE_DB) return unavailable()
  const headers = new Headers(request.headers)
  headers.set('X-Learning-Origin', origin)
  headers.delete('X-Forwarded-For')
  try {
    if (isSync) {
      headers.delete('Content-Length')
      const auth = await env.LEARNING_SYNC.fetch(new Request(origin + '/api/auth/me', { headers }))
      if (!auth.ok) return new Response(auth.body, auth)
      return await sync(request, env.SCIENCE_DB, (await auth.json()).user?.id)
    }
    const result = await env.LEARNING_SYNC.fetch(new Request(request, { headers }))
    const response = new Response(result.body, result)
    response.headers.set('Cache-Control', 'no-store')
    response.headers.delete('Access-Control-Allow-Origin')
    return response
  } catch { return unavailable() }
}
