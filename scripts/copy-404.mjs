import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
copyFileSync(`${dist}index.html`, `${dist}404.html`)
console.log('copied dist/index.html -> dist/404.html')
