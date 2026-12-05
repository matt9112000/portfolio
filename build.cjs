const fs = require('node:fs')
const out = 'dist'
fs.mkdirSync(out)
for (const name of fs.readdirSync('.')) {
  if (['archive','assets','clips','details','films','motion'].includes(name) || /\.(html|css|js|webmanifest)$/.test(name)) {
    fs.cpSync(name, out + '/' + name, {recursive:true})
  }
}
