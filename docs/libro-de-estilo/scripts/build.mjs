#!/usr/bin/env node
/**
 * Libro de estilo BALANZIA: regenera las imágenes del documento.
 *
 *   tokens.json  ─┐
 *   src/bundle.css├─> .build/*.html ─(Playwright)─> img/*.png
 *   src/components/*.html ┘
 *
 * Uso (desde esta carpeta):
 *   npm install        # solo la primera vez (usa tu Google Chrome; no descarga navegadores)
 *   node scripts/build.mjs            # genera img/*.png
 *   node scripts/build.mjs --docs     # además exporta .docx y .html con Pandoc
 *   node scripts/build.mjs --captures # además recaptura las cabeceras reales del front (SITE_URL)
 *   node scripts/build.mjs --docs --pdf # además imprime el HTML a PDF con Chrome (sin instalar nada más)
 *
 * Variables opcionales: CHROME_PATH (ruta a otro Chrome/Chromium), SITE_URL (para --captures).
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { execFileSync } from 'node:child_process'
import { chromium } from 'playwright'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BUILD = join(ROOT, '.build')
const IMG = join(ROOT, 'img')
mkdirSync(BUILD, { recursive: true })
mkdirSync(IMG, { recursive: true })

const tokens = JSON.parse(readFileSync(join(ROOT, 'tokens.json'), 'utf8'))
const bundleCss = readFileSync(join(ROOT, 'src/bundle.css'), 'utf8')

/* ---------- tokens.json -> tokens.css ---------- */
const themes = tokens.color.themes.map(t => t.id)
const first = themes[0]
const val = (v, theme) => {
	const raw = typeof v === 'string' ? v : (v[theme] ?? v[first])
	return raw.replace(/^\{(.+)\}$/, 'var(--$1)')
}
const colorBlock = theme => tokens.color.tokens.map(t => `  --${t.name}: ${val(t.value, theme)};`).join('\n')
const flat = ['spacing', 'radius', 'shadow', 'border']
	.filter(k => tokens[k])
	.flatMap(k => tokens[k].tokens.map(t => `  --${t.name}: ${t.value};`))
const families = Object.entries(tokens.type.families).map(([k, v]) => `  --font-${k}: ${v};`)
const faces = tokens.type.fonts
	.map(f => `@font-face { font-family: "${f.family}"; src: url("../${f.file}") format("woff2"); font-weight: ${f.weight}; font-style: ${f.style || 'normal'}; font-display: block; }`)
	.join('\n')
const tokensCss = [
	faces,
	`:root, [data-theme="${first}"] {\n${colorBlock(first)}\n}`,
	...themes.slice(1).map(t => `[data-theme="${t}"] {\n${colorBlock(t)}\n}`),
	`:root {\n${[...flat, ...families].join('\n')}\n}`,
].join('\n\n')
writeFileSync(join(BUILD, 'tokens.css'), tokensCss)

/* ---------- páginas a renderizar ---------- */
const page = (body, { theme = first, width = 960 } = {}) => `<!doctype html>
<html lang="es" data-theme="${theme}"><head><meta charset="utf-8">
<link rel="stylesheet" href="tokens.css"><style>${bundleCss}
html,body{width:${width}px}</style></head><body>${body}</body></html>`

const jobs = []

// Componentes: el ancho sale del marcador @dsCard (width=…), por defecto 960
for (const file of readdirSync(join(ROOT, 'src/components')).filter(f => f.endsWith('.html'))) {
	const name = file.replace('.html', '')
	const src = readFileSync(join(ROOT, 'src/components', file), 'utf8')
	const width = Number((src.match(/@dsCard[^>]*\bwidth=(\d+)/) || [])[1] || 960)
	const body = src.replace(/^<!--[^]*?-->\s*/, '')
	jobs.push({ out: `component-${name}`, html: page(body, { width }), width })
}

// Paleta: cada token en claro y oscuro
const swatch = (t, theme) => {
	const v = val(t.value, theme)
	return `<div style="display:flex;gap:12px;align-items:center;padding:8px 0;border-bottom:1px solid #e5e5e5">
	<div style="width:72px;height:44px;flex:none;background:${v};border:1px solid rgba(0,0,0,.12)"></div>
	<div style="font:400 13px/1.35 var(--font-sans);color:#343434"><strong>${t.name}</strong><br><code style="font-size:12px">${typeof t.value === 'string' ? t.value : t.value[theme] ?? t.value[first]}</code></div></div>`
}
const palette = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 40px;padding:24px;background:#fff">
	<div><p class="bz-label">Tema claro</p>${tokens.color.tokens.map(t => swatch(t, first)).join('')}</div>
	<div><p class="bz-label">Tema oscuro</p>${tokens.color.tokens.map(t => swatch(t, themes[1] || first)).join('')}</div></div>`
jobs.push({ out: 'tokens-colores', html: page(palette, { width: 960 }), width: 960 })

// Escala tipográfica
const typeRows = tokens.type.groups
	.flatMap(g => g.styles.map(s => `<div style="display:grid;grid-template-columns:170px 1fr;gap:24px;align-items:baseline;padding:14px 0;border-bottom:1px solid var(--line)">
	<div style="font:400 12px/1.4 var(--font-sans);color:var(--ink-muted)"><strong style="color:var(--ink)">${s.name}</strong><br>${s.fontSize} · ${s.fontWeight ?? ''} · ${s.lineHeight ?? ''}</div>
	<div style="font-family:var(--font-sans);font-size:${s.fontSize};font-weight:${s.fontWeight ?? 400};line-height:${s.lineHeight ?? 1.2};letter-spacing:${s.letterSpacing ?? 'normal'};color:var(--ink);text-wrap:balance${/eyebrow|label|nav/.test(s.name) ? ';text-transform:uppercase' : ''}${s.name === 'eyebrow' ? ';color:var(--primary)' : ''}">${s.sample ?? s.name}</div></div>`))
	.join('')
jobs.push({ out: 'tokens-tipografia', html: page(`<div style="padding:24px 32px;background:#ffffff">${typeRows}</div>`, { width: 1100 }), width: 1100 })

// Logotipos
const logos = ['orange', 'ink', 'white']
	.map(c => `<div style="padding:40px;background:${c === 'white' ? '#252525' : c === 'ink' ? '#fff' : '#f7f5f0'}"><img src="../logos/balanzia-logo-${c}.svg" style="width:100%;display:block"></div>`)
	.join('')
jobs.push({ out: 'logotipos', html: page(`<div style="display:grid;grid-template-columns:1fr 1fr 1fr">${logos}</div>`, { width: 960 }), width: 960 })

/* ---------- render ---------- */
// Navegador: CHROME_PATH si se indica; si no, el Google Chrome instalado (channel 'chrome');
// y si no hay Chrome, el Chromium que Playwright tenga en su caché compartida.
const launchBrowser = async () => {
	if (process.env.CHROME_PATH) return chromium.launch({ executablePath: process.env.CHROME_PATH })
	try {
		return await chromium.launch({ channel: 'chrome' })
	} catch {
		return chromium.launch()
	}
}
const browser = await launchBrowser()
const ctx = await browser.newContext({ deviceScaleFactor: 2 })
for (const job of jobs) {
	const file = join(BUILD, `${job.out}.html`)
	writeFileSync(file, job.html)
	const p = await ctx.newPage()
	await p.setViewportSize({ width: job.width, height: 40 })
	await p.goto(pathToFileURL(file).href)
	await p.evaluate(() => document.fonts.ready)
	await p.screenshot({ path: join(IMG, `${job.out}.png`), fullPage: true })
	await p.close()
	console.log('✔ img/' + job.out + '.png')
}
/* ---------- capturas reales del front (opcional) ---------- */
if (process.argv.includes('--captures')) {
	const cfg = JSON.parse(readFileSync(join(ROOT, 'src/captures.json'), 'utf8'))
	const site = (process.env.SITE_URL || 'https://balanzia.dev').replace(/\/$/, '')
	const live = await browser.newContext({ deviceScaleFactor: 2, viewport: cfg.viewport, ignoreHTTPSErrors: true })
	for (const c of cfg.captures) {
		const p = await live.newPage()
		await p.goto(site + c.path, { waitUntil: 'networkidle' })
		await p.waitForTimeout(3500) // deja arrancar sliders, WebGL y animaciones de entrada
		let height = c.height
		if (!height && c.selector) {
			height = await p.$eval(c.selector, el => Math.ceil(el.getBoundingClientRect().bottom))
		}
		height = Math.min(height || cfg.viewport.height, c.maxHeight || 4000)
		await p.screenshot({ path: join(IMG, `${c.out}.jpg`), type: 'jpeg', quality: 85, clip: { x: 0, y: 0, width: cfg.viewport.width, height } })
		await p.close()
		console.log('✔ img/' + c.out + '.jpg (' + site + c.path + ')')
	}
	await live.close()
}
await browser.close()

/* ---------- export opcional ---------- */
if (process.argv.includes('--docs')) {
	const md = join(ROOT, 'libro-de-estilo-balanzia.md')
	const run = args => execFileSync('pandoc', args, { cwd: ROOT, stdio: 'inherit' })
	run([md, '--toc', '-o', join(ROOT, 'libro-de-estilo-balanzia.docx')])
	run([md, '-s', '--toc', '--toc-depth=3', '--embed-resources', '-c', join(ROOT, 'src/html.css'), '-o', join(ROOT, 'libro-de-estilo-balanzia.html')])
	console.log('✔ .docx y .html exportados')
}

/* ---------- PDF (opcional): Chrome imprime el HTML exportado, así sale igual que en pantalla ---------- */
if (process.argv.includes('--pdf')) {
	const html = join(ROOT, 'libro-de-estilo-balanzia.html')
	if (!existsSync(html)) throw new Error('Falta el HTML: ejecuta antes npm run docs (o npm run pdf, que lo hace todo)')
	const pdfBrowser = await launchBrowser()
	const p = await pdfBrowser.newPage()
	await p.goto(pathToFileURL(html).href, { waitUntil: 'load' })
	await p.evaluate(() => document.fonts.ready)
	await p.pdf({
		path: join(ROOT, 'libro-de-estilo-balanzia.pdf'),
		format: 'A4',
		printBackground: true,
		preferCSSPageSize: true,
		displayHeaderFooter: true,
		headerTemplate: '<span></span>',
		footerTemplate: '<div style="width:100%;font:9px Helvetica,Arial,sans-serif;color:#888;padding:0 14mm;display:flex;justify-content:space-between"><span>BALANZIA — Libro de estilo</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
	})
	await pdfBrowser.close()
	console.log('✔ libro-de-estilo-balanzia.pdf')
}
