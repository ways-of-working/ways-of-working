#!/usr/bin/env node
// Serves build/ and runs axe-core (WCAG 2.2 AA + best-practice rules) in a real
// browser on key pages at desktop and phone width (with the phone search panel
// open), then checks colour contrast on every Lily theme. Exits 1 on any violation.
//   pnpm run build && pnpm run a11y
// Locally, set PW_CHANNEL=chrome to use the installed Chrome instead of Playwright's Chromium.
import { createReadStream, existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const build = path.join(siteRoot, 'build');
if (!existsSync(build)) {
	console.error('build/ not found: run `pnpm run build` first');
	process.exit(1);
}
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = createServer((req, res) => {
	let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
	let file = path.join(build, p);
	if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
	const found = existsSync(file) && statSync(file).isFile();
	if (!found) file = path.join(build, '404.html');
	res.writeHead(found ? 200 : 404, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
	createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
const AXE = { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] };
const problems = [];

async function audit(page, label, options = AXE) {
	await page.addScriptTag({ content: axeSource });
	const result = await page.evaluate((o) => axe.run(document, o), options);
	for (const v of result.violations) problems.push(`${label}: ${v.id} (${v.impact}, ${v.nodes.length}) ${v.nodes[0].html.slice(0, 90)}`);
	return result.violations.length;
}

const PAGES = ['/en-us/', '/en-us/glossary/', '/en-us/meetings/', '/en-us/the-core-protocols-by-mccarthy/', '/en-us/?meetings', '/cy-gb/', '/cy-gb/cyfarfodydd/', '/cy-001/', '/cy-ar/', '/en-gb/', '/en-001/', '/zh-cn/', '/zh-cn/会议/', '/zh-001/', '/zh-tw/', '/zh-tw/會議/', '/hi-in/', '/hi-in/बैठकें/', '/hi-001/', '/hi-np/', '/ar-001/', '/ar-001/الاجتماعات/', '/ar-eg/', '/ar-dz/', '/es-mx/', '/es-es/reuniones/', '/de-de/', '/de-de/meetings/', '/id-id/', '/id-id/rapat/', '/id-my/', '/ru-ru/', '/ru-ru/встречи/', '/ru-by/', '/fr-fr/', '/fr-fr/réunions/', '/fr-ca/', '/fr-ca/courriel/', '/ja-jp/', '/ja-jp/会議/', '/ko-kr/', '/ko-kr/회의/', '/bn-bd/', '/bn-bd/সভা/', '/bn-001/', '/bn-in/', '/tr-tr/', '/tr-tr/toplantılar/', '/tr-001/', '/it-it/', '/it-it/riunioni/', '/it-001/', '/th-th/', '/th-th/การประชุม/', '/th-001/', '/et-ee/', '/et-ee/koosolekud/', '/et-001/', '/fi-fi/', '/fi-fi/kokoukset/', '/fi-001/', '/is-is/', '/is-is/fundir/', '/is-001/', '/pt-br/', '/pt-br/reunioes/', '/pt-001/', '/ur-pk/', '/ur-pk/میٹنگز/', '/ur-001/', '/pcm-ng/', '/pcm-ng/meeting-dem/', '/pcm-001/', '/mr-in/', '/mr-in/बैठका/', '/mr-001/', '/te-in/', '/te-in/సమావేశాలు/', '/te-001/', '/ta-in/', '/ta-in/கூட்டங்கள்/', '/ta-001/', '/vi-vn/', '/vi-vn/cuộc-họp/', '/vi-001/', '/yue-hk/', '/yue-hk/會議/', '/yue-001/', '/tl-ph/', '/tl-ph/mga-pulong/', '/tl-001/', '/wuu-cn/', '/wuu-cn/会议/', '/wuu-001/', '/fa-ir/', '/fa-ir/جلسات/', '/fa-001/', '/ha-ng/', '/ha-ng/tarurruka/', '/ha-001/', '/gu-in/', '/gu-in/બેઠકો-બ્રીફિંગ-સ્ટેન્ડઅપ-વગેરે-માટે-કામ-કરવાની-રીતો/', '/gu-001/', '/kn-in/', '/kn-in/ಸಭೆಗಳು/', '/kn-001/', '/pl-pl/', '/pl-pl/spotkania/', '/pl-001/', '/ro-ro/', '/ro-ro/intalniri/', '/ro-001/', '/nl-nl/', '/nl-nl/vergaderingen/', '/nl-001/', '/cs-cz/', '/cs-cz/schuzky/', '/cs-001/', '/sv-se/', '/sv-se/moten/', '/sv-001/', '/pt-pt/', '/pt-pt/reunioes/', '/hu-hu/', '/hu-hu/ertekezletek/', '/hu-001/', '/de-at/', '/de-at/meetings/', '/el-gr/', '/el-gr/συναντήσεις/', '/el-001/', '/bg-bg/', '/bg-bg/срещи/', '/bg-001/', '/da-dk/', '/da-dk/moder/', '/da-001/', '/sk-sk/', '/sk-sk/stretnutia/', '/sk-001/', '/fr-be/', '/fr-be/réunions/', '/hr-hr/', '/hr-hr/sastanci/', '/hr-001/', '/lt-lt/', '/lt-lt/susirinkimai/', '/lt-001/', '/sl-si/', '/sl-si/sestanki/', '/sl-001/', '/lv-lv/', '/lv-lv/sapulces/', '/lv-001/', '/el-cy/', '/el-cy/συναντήσεις/', '/lb-lu/', '/lb-lu/reuniounen/', '/lb-001/', '/mt-mt/', '/mt-mt/laqghat/', '/mt-001/', '/ga-ie/', '/ga-ie/cruinnithe/', '/ga-001/', '/bho-in/', '/bho-in/बइठक/', '/bho-001/', '/jv-001/', '/jv-001/rapat/', '/pa-001/', '/pa-001/ਮੀਟਿੰਗਾਂ/', '/no-such-page/'];

let checks = 0;
for (const width of [1200, 390]) {
	const page = await browser.newPage({ viewport: { width, height: 800 } });
	for (const url of PAGES) {
		await page.goto(base + url);
		await page.waitForTimeout(700);
		if (url.includes('?')) await page.waitForSelector('ol.results li', { timeout: 15000 }).catch(() => {});
		await audit(page, `${url} @${width}px`);
		checks++;
	}
	if (width === 390) {
		await page.goto(base + '/en-us/');
		await page.waitForTimeout(700);
		await page.locator('.site-header-controls .search-picker-button').click();
		await page.waitForTimeout(300);
		await audit(page, '/en-us/ @390px (search open)');
		checks++;
	}
	await page.close();
}

// Colour contrast on every theme, for the landing page and a document.
const themes = readdirSync(path.join(build, 'themes')).filter((f) => f.endsWith('.css')).map((f) => f.replace(/\.css$/, ''));
for (const theme of themes) {
	const context = await browser.newContext({ viewport: { width: 1200, height: 900 } });
	await context.addInitScript((t) => localStorage.setItem('wow-theme', t), theme);
	const page = await context.newPage();
	for (const url of ['/en-us/', '/en-us/meetings/']) {
		await page.goto(base + url);
		await page.waitForTimeout(400);
		await audit(page, `theme ${theme} ${url}`, { runOnly: ['color-contrast'] });
		checks++;
	}
	await context.close();
}

await browser.close();
server.close();
console.log(`${checks} axe checks (${PAGES.length} pages x 2 widths, search panel, ${themes.length} themes); ${problems.length} violation(s)`);
for (const p of problems.slice(0, 25)) console.log('  ' + p);
process.exit(problems.length ? 1 : 0);
