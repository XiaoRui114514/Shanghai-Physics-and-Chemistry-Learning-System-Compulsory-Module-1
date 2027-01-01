// 生成单文件，无需第三方软件包。运行 node offline.mjs [输出路径]
import { readFileSync, writeFileSync } from 'node:fs'
const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8')
const mark = 'data:image/svg+xml;base64,' + Buffer.from(read('mark.svg')).toString('base64')
const page = read('index.html')
  .replace(/ *<!-- hosted -->[\s\S]*?<!-- \/hosted -->/, '')
  .replace(
    /<link rel="stylesheet" href="style.css"\s*\/>/,
    () => '<style>' + read('style.css') + '</style>',
  )
  .replace(
    /<script src="([a-z]+\.js)"><\/script>/g,
    (_, file) => '<script>' + read(file).replaceAll('</script>', '<\\/script>') + '</script>',
  )
  .replaceAll('mark.svg', mark)
writeFileSync(process.argv[2] || 'offline.html', page)
