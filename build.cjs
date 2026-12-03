const fs = require('node:fs')
const out = 'dist'
if (process.env.VERCEL_ENV !== 'preview') {
  throw new Error('This portfolio is for protected preview deployments only.')
}
fs.mkdirSync(out)
for (const name of fs.readdirSync('.')) {
  if (['archive','assets','clips','details','films','motion'].includes(name) || /\.(html|css|js)$/.test(name)) {
    fs.cpSync(name, out + '/' + name, {recursive:true})
  }
}
