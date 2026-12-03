const fs = require('node:fs')
const out = 'dist'
if (process.env.VERCEL_ENV !== 'preview') {
  fs.mkdirSync(out)
  fs.writeFileSync(out + '/404.html', 'Not found')
  process.exit(0)
}
fs.mkdirSync(out)
for (const name of fs.readdirSync('.')) {
  if (['archive','assets','clips','details','films','motion'].includes(name) || /\.(html|css|js)$/.test(name)) {
    fs.cpSync(name, out + '/' + name, {recursive:true})
  }
}
