// Cloudflare Pages build. Never copy local records, tools or the functions directory.
import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs'
mkdirSync('dist/download', { recursive: true })
for (const file of [
  'account.js', 'cloud.js', 'app.js', 'bank.js', 'support.js', 'lab.js', 'samples.js',
  'review.js', 'style.css', 'mark.svg', '_routes.json', 'download/Shanghai-Science.html',
]) copyFileSync(file, 'dist/' + file)
const page = readFileSync('index.html', 'utf8')
const production = !process.env.CF_PAGES || process.env.CF_PAGES_BRANCH === 'main'
writeFileSync('dist/index.html', production ? page.replace('</head>', '<meta name="science-cloud" content="enabled">\n  </head>') : page)
