const fs = require('fs')
const path = require('path')
const archiver = require('archiver')

const outPath = path.join(__dirname, 'react-admin-panel.zip')
const output = fs.createWriteStream(outPath)
const archive = archiver('zip', { zlib: { level: 9 } })

output.on('close', () => console.log(`done: ${archive.pointer()} bytes`))
archive.on('error', (e) => { throw e })

archive.pipe(output)
archive.directory(path.join(__dirname, '..'), false)
archive.finalize()
