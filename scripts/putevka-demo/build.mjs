// Сборка Interactive Demo сайта Путёвка в один HTML-файл для раздела «Проекты» Asman Tech.
// Только читает запущенный локально сайт Путёвки, файлы проекта Путёвки не меняет.
// Подробности — README.md рядом.
//   node scripts/putevka-demo/build.mjs [выходной файл]   (по умолчанию public/projects/putevka/demo/index.html)
import { createRequire } from 'module'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// папка сайта Путёвки: оттуда берутся Playwright и sharp
const WEB = process.env.PUTEVKA_WEB || '/home/nur/projects/putevka.kg/web'
const require = createRequire(path.join(WEB, 'package.json'))
const { chromium } = require('@playwright/test')
const sharp = require('sharp')

const HERE = path.dirname(fileURLToPath(import.meta.url))
const OUT = process.argv[2] || path.join(HERE, '../../public/projects/putevka/demo/index.html')
const BASE = 'http://localhost:3000' // сайт Путёвки должен быть запущен здесь (pnpm dev)

// ---------- какие страницы берём ----------
const routes = (await (await fetch(`${BASE}/site-routes.json`)).json()).valid
const SECTIONS = /^\/(tours|hotels|docs|blog|contacts|tickets)\//
const start = ['/', '/actual-tours/', ...routes.filter((p) => SECTIONS.test(p))]
const allow = (p) => p === '/' || p === '/actual-tours/' || SECTIONS.test(p)

const norm = (href) => {
  try {
    const u = new URL(href, BASE)
    if (!['localhost:3000', 'putevka.kg', 'www.putevka.kg'].includes(u.host)) return null
    let p = u.pathname
    if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/'
    return p
  } catch { return null }
}

const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome'
const browser = await chromium.launch({ executablePath: CHROME })
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
// внешние скрипты (Tourvisor, Яндекс, аналитика) при съёмке не нужны
await ctx.route(/^https?:\/\/(?!localhost:3000)/, (r) => r.abort())
const page = await ctx.newPage()

const pages = {}
const aliases = {}
const sheets = new Map() // ключ -> css
const queue = [...new Set(start)]
const seen = new Set(queue)
let mega = null

while (queue.length) {
  const p = queue.shift()
  // dev-сервер собирает страницу при первом заходе — ждём дольше и пробуем ещё раз
  let res = null, err = ''
  await fetch(BASE + p).catch(() => {}) // прогрев: страница собирается до съёмки
  for (let t = 0; t < 5 && !res; t++) {
    res = await page.goto(BASE + p, { waitUntil: 'load', timeout: 120000 }).catch((e) => { err = e.message.split('\n')[0]; return null })
    if (!res) await page.waitForTimeout(2500)
  }
  if (!res || res.status() !== 200) { console.log('skip', p, res?.status() ?? err); continue }
  // адрес после перенаправления (старые адреса туров) — сохраняем страницу и под ним
  const finalPath = norm(page.url())
  await page.waitForTimeout(700)
  await page.evaluate(() => document.querySelectorAll('#customPopup').forEach((e) => e.remove()))

  // выпадающие окна меню снимаем один раз (на главной)
  if (!mega && p === '/') {
    mega = []
    const n = await page.locator('.sh-nav__link').count()
    for (let i = 0; i < n; i++) {
      await page.locator('.sh-nav__link').nth(i).hover()
      await page.waitForTimeout(450)
      mega.push(await page.evaluate(() => document.querySelector('.sh-mega')?.outerHTML || null))
    }
    await page.mouse.move(700, 700)
    await page.waitForTimeout(400)
  }

  const data = await page.evaluate(() => {
    window.scrollTo(0, 0)
    const abs = (u, base) => { try { return new URL(u, base).href } catch { return u } }
    // стили страницы (адреса внутри — абсолютные)
    const css = []
    // правила файла стилей; @import раскрываем (так подключена сетка Bootstrap в старом main.css)
    const dump = (sheet) => {
      let rules
      try { rules = sheet.cssRules } catch { return '' }
      const base = sheet.href || location.href
      let text = ''
      for (const r of rules) {
        if (r instanceof CSSImportRule) {
          const inner = r.styleSheet ? dump(r.styleSheet) : ''
          const media = r.media && r.media.mediaText
          text += media ? `@media ${media}{${inner}}\n` : inner
          continue
        }
        let t = r.cssText
        if (r instanceof CSSFontFaceRule) {
          const src = r.style.getPropertyValue('src')
          const m = src.match(/url\("?([^")]+\.woff2)"?\)/) || src.match(/url\("?([^")]+\.woff)"?\)/)
          if (m) t = t.replace(/src:[^;]+;/, `src: url("${abs(m[1], base)}") format("${m[1].endsWith('2') ? 'woff2' : 'woff'}");`)
        }
        t = t.replace(/url\("?([^")]+)"?\)/g, (_, u) => (u.startsWith('data:') ? `url("${u}")` : `url("${abs(u, base)}")`))
        text += t + '\n'
      }
      return text
    }
    for (const s of document.styleSheets) {
      const text = dump(s)
      if (text) css.push({ key: s.href || 'inline:' + text.length + ':' + text.slice(0, 200), text })
    }

    // чистка: скрипты, окна, служебное Next.js
    document.querySelectorAll('#customPopup, script, noscript, nextjs-portal, next-route-announcer, template, link[rel="preload"], .popup, .sh-mega, .cg-lightbox').forEach((e) => e.remove())
    document.querySelectorAll('[class*="popup"]').forEach((e) => { if (e.closest('body') && /(^|\s)popup/.test(e.className)) e.remove() })
    // плавное появление: в демо всё сразу видно
    document.documentElement.classList.remove('reveal-on', 'sh-locked', 'cg-locked')
    document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-in', 'is-instant'))
    // шапка — в начальном состоянии
    const header = document.querySelector('header.sh')
    const inverse = !!header?.classList.contains('is-inverse')
    header?.classList.remove('is-hidden', 'is-scrolled', 'is-open')
    // фото тура/отеля: в демо не больше трёх (размер файла)
    document.querySelectorAll('.cg-gallery').forEach((g) => {
      const items = [...g.querySelectorAll('.cg-gallery__item')]
      items.slice(3).forEach((e) => e.remove())
      const k = Math.min(items.length, 3)
      g.className = g.className.replace(/cg-gallery--\d/, `cg-gallery--${k}`)
      g.querySelectorAll('[data-more]').forEach((e) => e.removeAttribute('data-more'))
      g.querySelectorAll('.cg-gallery__item').forEach((e, i) => e.setAttribute('aria-label', `Открыть фото ${i + 1} из ${k}`))
      const all = g.querySelector('.cg-gallery__all')
      if (all) { if (k < 2) all.remove(); else { all.setAttribute('data-label', `Все фото · ${k}`); all.setAttribute('aria-label', `Все фото, ${k}`) } }
    })
    // карта Яндекса: содержимое построит скрипт демо
    document.querySelectorAll('.ct__map-canvas').forEach((e) => { e.innerHTML = '' })
    // поиск Tourvisor работает только на домене putevka.kg — в демо статичный макет формы
    document.querySelectorAll('.hp-hero__search').forEach((e) => { e.innerHTML = '<div class="demo-tv" data-demo-tv=""></div>' })
    // ссылки на внутренние страницы — относительные
    document.querySelectorAll('a[href]').forEach((a) => {
      const h = a.getAttribute('href')
      if (/^https?:\/\/(localhost:3000|putevka\.kg|www\.putevka\.kg)/.test(h)) a.setAttribute('href', h.replace(/^https?:\/\/[^/]+/, '') || '/')
    })
    return {
      title: document.title,
      htmlClass: document.documentElement.className,
      bodyClass: document.body.className,
      body: document.body.innerHTML,
      inverse,
      css,
      links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    }
  })

  for (const s of data.css) if (!sheets.has(s.key)) sheets.set(s.key, s.text)
  if (finalPath && finalPath !== p && pages[finalPath]) { aliases[p] = finalPath; continue }
  pages[p] = { t: data.title, hc: data.htmlClass, bc: data.bodyClass, h: data.body, inv: data.inverse }
  if (finalPath && finalPath !== p) aliases[p] = finalPath
  // главная: обойти и страницы стран, на которые она ссылается
  for (const l of data.links) {
    const q = norm(l)
    if (!q || seen.has(q)) continue
    if (allow(q) || (p === '/' && q.startsWith('/tag/'))) { seen.add(q); queue.push(q) }
  }
  console.log('ok', p, Math.round(data.body.length / 1024) + 'KB')
}
await browser.close()

// ---------- картинки, шрифты, иконки ----------
// сброс стилей Meyer — старый main.css подключает его с cdnjs через @import; в демо он внутри файла
const RESET = 'https://cdnjs.cloudflare.com/ajax/libs/meyer-reset/2.0/reset.min.css'
const reset = await (await fetch(RESET)).text()
let css = reset.replace(/\/\*[\s\S]*?\*\//g, '') + '\n' + [...sheets.values()].join('\n')
const assetRe = /https?:\/\/localhost:3000\/[^\s"'()<>&]+?\.(?:jpe?g|png|webp|gif|svg|woff2?|ico)/gi
const urls = new Set()
const scan = (s) => { for (const m of s.matchAll(assetRe)) urls.add(m[0]) }
scan(css)
for (const p of Object.values(pages)) scan(p.h)
if (mega) mega.forEach((m) => m && scan(m))

const SPRITE = `${BASE}/assets/img/sprite.svg`
const assets = []
const token = new Map()
let total = 0
for (const u of urls) {
  if (u === SPRITE) continue
  const r = await fetch(u)
  if (!r.ok) { console.log('нет файла', u); continue }
  const buf = Buffer.from(await r.arrayBuffer())
  let mime, out
  if (/\.(jpe?g|png|webp|gif)$/i.test(u)) {
    const hero = /main__bg/.test(u)
    const small = /call\.png$/.test(u)
    out = await sharp(buf).rotate().resize({ width: hero ? 1440 : small ? 480 : 720, withoutEnlargement: true }).webp({ quality: hero ? 50 : 42, effort: 6, smartSubsample: true }).toBuffer()
    mime = 'image/webp'
  } else if (/\.svg$/i.test(u)) { out = buf; mime = 'image/svg+xml' }
  else if (/\.woff2$/i.test(u)) { out = buf; mime = 'font/woff2' }
  else if (/\.woff$/i.test(u)) { out = buf; mime = 'font/woff' }
  else { out = buf; mime = 'image/x-icon' }
  token.set(u, `@@A${assets.length}@@`)
  assets.push([mime, out.toString('base64')])
  total += out.length
}
console.log('файлов:', assets.length, 'вес:', Math.round(total / 1024) + 'KB', 'стили:', Math.round(css.length / 1024) + 'KB',
  'страницы:', Math.round(Object.values(pages).reduce((a, p) => a + p.h.length, 0) / 1024) + 'KB')

const sprite = (await (await fetch(SPRITE)).text()).replace(/<\?xml[^>]*>/, '').replace('<svg', '<svg style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"')
const fix = (s) => s
  .replace(/(xlink:href|href)="https?:\/\/localhost:3000\/assets\/img\/sprite\.svg#/g, '$1="#')
  .replace(assetRe, (m) => token.get(m) || m)
  .replace(/https?:\/\/localhost:3000(?=\/)/g, '')
css = fix(css)
for (const p of Object.values(pages)) p.h = fix(p.h)
const megaFixed = (mega || []).map((m) => (m ? fix(m) : null))

// ---------- сборка файла ----------
const shell = fs.readFileSync(path.join(HERE, 'shell.html'), 'utf8')
const payload = JSON.stringify({ pages, aliases, mega: megaFixed, assets }).replace(/<\/(script)/gi, '<\\/$1')
const html = shell
  .replace('/*__CSS__*/', () => css.replace(/<\/style/gi, '<\\/style'))
  .replace('<!--__SPRITE__-->', () => sprite)
  .replace('"__DATA__"', () => payload)
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, html)
console.log('страниц:', Object.keys(pages).length, '→', OUT, Math.round(html.length / 1024) + 'KB')
