// Обложка проекта (2000×1700) — первый экран собранного демо.
//   node scripts/putevka-demo/cover.mjs   → public/projects/putevka/cover.jpg
import { createRequire } from 'module'
import http from 'http'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const WEB = process.env.PUTEVKA_WEB || '/home/nur/projects/putevka.kg/web'
const require = createRequire(path.join(WEB, 'package.json'))
const { chromium } = require('@playwright/test')
const sharp = require('sharp')

const HERE = path.dirname(fileURLToPath(import.meta.url))
const DEMO = path.join(HERE, '../../public/projects/putevka/demo/index.html')
const OUT = path.join(HERE, '../../public/projects/putevka/cover.jpg')

// демо открываем через временный локальный сервер (blob-адреса и история не работают из file://)
const server = http.createServer((_, res) => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); fs.createReadStream(DEMO).pipe(res) })
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const url = `http://127.0.0.1:${server.address().port}/#/`

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome' })
const page = await browser.newPage({ viewport: { width: 1440, height: 1224 }, deviceScaleFactor: 2000 / 1440 })
await page.goto(url)
await page.waitForTimeout(2000)
await page.addStyleTag({ content: '.fdock{display:none!important}' }) // без плавающих кнопок WhatsApp / «Все туры»
const buf = await page.screenshot()
await sharp(buf).resize(2000, 1700).jpeg({ quality: 84, mozjpeg: true }).toFile(OUT)
await browser.close()
server.close()
console.log('обложка →', OUT)
