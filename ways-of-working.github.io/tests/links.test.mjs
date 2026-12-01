import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveLink } from '../src/lib/links.js';
import { queryFromSearch, search } from '../src/lib/search.js';
import { localeLabel, pathForLocale, routeForLanguages, toTag, topicPath } from '../src/lib/locales.js';

const slugs = { 'en-us': new Set(['chat', 'mutual', 'makers-schedule-managers-schedule-by-paul-graham', 'glossary']), 'es-001': new Set(['charla']) };
const SRC = 'https://github.com/ways-of-working/ways-of-working/blob/main';
const ASSETS = new Set(['README.png']);
/** @param {string} href @param {string} from */
const r = (href, from) => resolveLink(href, from, slugs, SRC, ASSETS);

test('locale home links to its topics', () => {
	assert.equal(r('glossary/', 'locales/en-us/index.md'), '/en-us/glossary/');
	assert.equal(r('chat', 'locales/en-us/index.md'), '/en-us/chat/');
	assert.equal(r('chat/index.md#top', 'locales/en-us/index.md'), '/en-us/chat/#top');
	assert.equal(r('charla/', 'locales/es-001/index.md'), '/es-001/charla/');
});

test('links between topics', () => {
	assert.equal(r('../chat', 'locales/en-us/mutual/index.md'), '/en-us/chat/');
	assert.equal(r('../mutual/index.md', 'locales/en-us/chat/index.md'), '/en-us/mutual/');
	assert.equal(r('../makers-schedule-managers-schedule-by-paul-graham.md', 'locales/en-us/chat/index.md'), '/en-us/makers-schedule-managers-schedule-by-paul-graham/');
	assert.equal(r('../index.md', 'locales/en-us/chat/index.md'), '/en-us/');
	assert.equal(r('../../es-001/charla/', 'locales/en-us/chat/index.md'), '/es-001/charla/');
});

test('repository root and old layout', () => {
	assert.equal(r('../../../README.md', 'locales/en-us/chat/index.md'), '/en-us/');
	assert.equal(r('../../../doc/chat/', 'locales/en-us/mutual/index.md'), '/en-us/chat/');
	assert.equal(r('../../README.png', 'locales/en-us/index.md'), '/README.png');
});

test('absolute links and anchors are unchanged', () => {
	assert.equal(r('https://example.com/x', 'locales/en-us/index.md'), 'https://example.com/x');
	assert.equal(r('#ideas', 'locales/en-us/index.md'), '#ideas');
	assert.equal(r('mailto:a@example.com', 'locales/en-us/index.md'), 'mailto:a@example.com');
});

test('unpublished files link to the repository', () => {
	assert.equal(r('../nope/', 'locales/en-us/chat/index.md'), `${SRC}/locales/en-us/nope/`);
});

test('locales', () => {
	assert.equal(toTag('en-us'), 'en-US');
	assert.equal(toTag('en-gb-oxendict'), 'en-GB-oxendict');
	assert.equal(localeLabel('en-us'), 'English - United States');
	assert.equal(localeLabel('en-001'), 'English');
	assert.equal(routeForLanguages(['zu-ZA', 'en-GB']), 'en-gb');
	assert.equal(routeForLanguages(['en-US']), 'en-us');
	assert.equal(routeForLanguages(['en-AU']), 'en-001');
	assert.equal(routeForLanguages(['cy']), 'cy-001');
	assert.equal(routeForLanguages(['cy-GB']), 'cy-gb');
	assert.equal(localeLabel('cy-001'), 'Cymraeg');
	assert.equal(routeForLanguages(['cy-AR']), 'cy-ar');
	assert.equal(localeLabel('cy-ar'), 'Cymraeg - Yr Ariannin');
	assert.equal(pathForLocale('/en-us/meetings/', 'cy-001'), '/cy-001/cyfarfodydd/');
	assert.equal(routeForLanguages(['zu-ZA']), 'en-us');
	assert.equal(routeForLanguages(['zh-CN']), 'zh-cn');
	assert.equal(routeForLanguages(['zh-TW']), 'zh-tw');
	assert.equal(routeForLanguages(['zh-HK']), 'zh-001');
	assert.equal(localeLabel('zh-tw'), '中文 - 台灣');
	assert.equal(localeLabel('en-gb'), 'English - Great Britain');
	assert.equal(localeLabel('cy-gb'), 'Cymraeg - Prydain Fawr');
	assert.equal(pathForLocale('/en-us/meetings/', 'zh-tw'), '/zh-tw/會議/');
	assert.equal(localeLabel('zh-001'), '中文');
	assert.equal(pathForLocale('/en-us/meetings/', 'zh-cn'), '/zh-cn/会议/');
	assert.equal(topicPath('zh-001', 'glossary'), '/zh-001/术语表/');
	assert.equal(routeForLanguages(['hi-IN']), 'hi-in');
	assert.equal(routeForLanguages(['hi']), 'hi-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'hi-in'), '/hi-in/बैठकें/');
	assert.equal(routeForLanguages(['hi-NP']), 'hi-np');
	assert.equal(localeLabel('hi-np'), 'हिन्दी - नेपाल');
	assert.equal(topicPath('hi-001', 'glossary'), '/hi-001/शब्दावली/');
	assert.equal(routeForLanguages(['ar-EG']), 'ar-eg');
	assert.equal(routeForLanguages(['ar-DZ']), 'ar-dz');
	assert.equal(routeForLanguages(['ar-SA']), 'ar-001');
	assert.equal(localeLabel('ar-eg'), 'العربية - مصر');
	assert.equal(localeLabel('ar-dz'), 'العربية - الجزائر');
	assert.equal(pathForLocale('/en-us/meetings/', 'ar-dz'), '/ar-dz/الاجتماعات/');
	assert.equal(localeLabel('ar-001'), 'العربية');
	assert.equal(pathForLocale('/en-us/meetings/', 'ar-001'), '/ar-001/الاجتماعات/');
	assert.equal(topicPath('ar-001', 'glossary'), '/ar-001/المسرد/');
	assert.equal(routeForLanguages(['es-MX']), 'es-mx');
	assert.equal(routeForLanguages(['es-ES']), 'es-es');
	assert.equal(routeForLanguages(['es-AR']), 'es-001');
	assert.equal(localeLabel('es-001'), 'Español');
	assert.equal(pathForLocale('/en-us/meetings/', 'es-es'), '/es-es/reuniones/');
	assert.equal(routeForLanguages(['de-DE']), 'de-de');
	assert.equal(routeForLanguages(['de-AT']), 'de-001');
	assert.equal(localeLabel('de-001'), 'Deutsch');
	assert.equal(localeLabel('id-001'), 'Bahasa Indonesia');
	assert.equal(routeForLanguages(['id-ID']), 'id-id');
	assert.equal(routeForLanguages(['id']), 'id-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'id-id'), '/id-id/rapat/');
	assert.equal(routeForLanguages(['id-MY']), 'id-my');
	assert.equal(localeLabel('id-my'), 'Bahasa Indonesia - Malaysia');
	assert.equal(pathForLocale('/en-us/meetings/', 'id-my'), '/id-my/rapat/');
	assert.equal(routeForLanguages(['ru-RU']), 'ru-ru');
	assert.equal(routeForLanguages(['ru-UA']), 'ru-001');
	assert.equal(routeForLanguages(['ru-BY']), 'ru-by');
	assert.equal(pathForLocale('/en-us/meetings/', 'ru-by'), '/ru-by/встречи/');
	assert.equal(localeLabel('ru-001'), 'Русский');
	assert.equal(pathForLocale('/en-us/meetings/', 'ru-ru'), '/ru-ru/встречи/');
	assert.equal(routeForLanguages(['fr-FR']), 'fr-fr');
	assert.equal(routeForLanguages(['fr-CA']), 'fr-ca');
	assert.equal(routeForLanguages(['fr-BE']), 'fr-001');
	assert.equal(pathForLocale('/en-us/email/', 'fr-ca'), '/fr-ca/courriel/');
	assert.equal(pathForLocale('/en-us/meetings/', 'fr-ca'), '/fr-ca/réunions/');
	assert.equal(localeLabel('fr-001'), 'Français');
	assert.equal(pathForLocale('/en-us/meetings/', 'fr-fr'), '/fr-fr/réunions/');
	assert.equal(routeForLanguages(['ja-JP']), 'ja-jp');
	assert.equal(routeForLanguages(['ja']), 'ja-001');
	assert.equal(localeLabel('ja-001'), '日本語');
	assert.equal(pathForLocale('/en-us/meetings/', 'ja-jp'), '/ja-jp/会議/');
	assert.equal(routeForLanguages(['tr-TR']), 'tr-tr');
	assert.equal(routeForLanguages(['tr']), 'tr-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'tr-tr'), '/tr-tr/toplantılar/');
	assert.equal(routeForLanguages(['it-IT']), 'it-it');
	assert.equal(routeForLanguages(['it']), 'it-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'it-it'), '/it-it/riunioni/');
	assert.equal(routeForLanguages(['th-TH']), 'th-th');
	assert.equal(routeForLanguages(['th']), 'th-001');
	assert.equal(routeForLanguages(['et-EE']), 'et-ee');
	assert.equal(routeForLanguages(['et']), 'et-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'th-th'), '/th-th/การประชุม/');
	assert.equal(pathForLocale('/en-us/meetings/', 'et-ee'), '/et-ee/koosolekud/');
	assert.equal(routeForLanguages(['fi-FI']), 'fi-fi');
	assert.equal(routeForLanguages(['fi']), 'fi-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'fi-fi'), '/fi-fi/kokoukset/');
	assert.equal(routeForLanguages(['is-IS']), 'is-is');
	assert.equal(routeForLanguages(['is']), 'is-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'is-is'), '/is-is/fundir/');
	assert.equal(routeForLanguages(['pt-BR']), 'pt-br');
	assert.equal(routeForLanguages(['pt']), 'pt-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'pt-br'), '/pt-br/reunioes/');
	assert.equal(routeForLanguages(['ur-PK']), 'ur-pk');
	assert.equal(routeForLanguages(['ur']), 'ur-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'ur-pk'), '/ur-pk/میٹنگز/');
	assert.equal(routeForLanguages(['pcm-NG']), 'pcm-ng');
	assert.equal(routeForLanguages(['pcm']), 'pcm-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'pcm-ng'), '/pcm-ng/meeting-dem/');
	assert.equal(routeForLanguages(['mr-IN']), 'mr-in');
	assert.equal(routeForLanguages(['mr']), 'mr-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'mr-in'), '/mr-in/बैठका/');
	assert.equal(routeForLanguages(['te-IN']), 'te-in');
	assert.equal(routeForLanguages(['te']), 'te-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'te-in'), '/te-in/సమావేశాలు/');
	assert.equal(routeForLanguages(['ta-IN']), 'ta-in');
	assert.equal(routeForLanguages(['ta']), 'ta-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'ta-in'), '/ta-in/கூட்டங்கள்/');
	assert.equal(routeForLanguages(['vi-VN']), 'vi-vn');
	assert.equal(routeForLanguages(['vi']), 'vi-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'vi-vn'), '/vi-vn/cuộc-họp/');
	assert.equal(routeForLanguages(['yue-HK']), 'yue-hk');
	assert.equal(routeForLanguages(['yue']), 'yue-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'yue-hk'), '/yue-hk/會議/');
	assert.equal(routeForLanguages(['tl-PH']), 'tl-ph');
	assert.equal(routeForLanguages(['tl']), 'tl-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'tl-ph'), '/tl-ph/mga-pulong/');
	assert.equal(routeForLanguages(['wuu-CN']), 'wuu-cn');
	assert.equal(routeForLanguages(['wuu']), 'wuu-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'wuu-cn'), '/wuu-cn/会议/');
	assert.equal(routeForLanguages(['fa-IR']), 'fa-ir');
	assert.equal(routeForLanguages(['fa']), 'fa-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'fa-ir'), '/fa-ir/جلسات/');
	assert.equal(routeForLanguages(['ha-NG']), 'ha-ng');
	assert.equal(routeForLanguages(['ha']), 'ha-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'ha-ng'), '/ha-ng/tarurruka/');
	assert.equal(routeForLanguages(['gu-IN']), 'gu-in');
	assert.equal(routeForLanguages(['gu']), 'gu-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'gu-in'), '/gu-in/બેઠકો-બ્રીફિંગ-સ્ટેન્ડઅપ-વગેરે-માટે-કામ-કરવાની-રીતો/');
	assert.equal(routeForLanguages(['kn-IN']), 'kn-in');
	assert.equal(routeForLanguages(['kn']), 'kn-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'kn-in'), '/kn-in/ಸಭೆಗಳು/');
	assert.equal(routeForLanguages(['pl-PL']), 'pl-pl');
	assert.equal(routeForLanguages(['pl']), 'pl-001');
	assert.equal(pathForLocale('/en-us/meetings/', 'pl-pl'), '/pl-pl/spotkania/');
	assert.equal(routeForLanguages(['ro-RO']), 'ro-ro');
	assert.equal(pathForLocale('/en-us/meetings/', 'ro-ro'), '/ro-ro/intalniri/');
	assert.equal(routeForLanguages(['nl-NL']), 'nl-nl');
	assert.equal(pathForLocale('/en-us/meetings/', 'nl-nl'), '/nl-nl/vergaderingen/');
	assert.equal(routeForLanguages(['cs-CZ']), 'cs-cz');
	assert.equal(pathForLocale('/en-us/meetings/', 'cs-cz'), '/cs-cz/schuzky/');
	assert.equal(routeForLanguages(['sv-SE']), 'sv-se');
	assert.equal(pathForLocale('/en-us/meetings/', 'sv-se'), '/sv-se/moten/');
	assert.equal(routeForLanguages(['ko-KR']), 'ko-kr');
	assert.equal(routeForLanguages(['ko']), 'ko-001');
	assert.equal(localeLabel('ko-001'), '한국어');
	assert.equal(pathForLocale('/en-us/meetings/', 'ko-kr'), '/ko-kr/회의/');
	assert.equal(routeForLanguages(['bn-BD']), 'bn-bd');
	assert.equal(routeForLanguages(['bn-IN']), 'bn-in');
	assert.equal(routeForLanguages(['bn']), 'bn-001');
	assert.equal(localeLabel('bn-001'), 'বাংলা');
	assert.equal(pathForLocale('/en-us/meetings/', 'bn-bd'), '/bn-bd/সভা/');
	assert.equal(topicPath('bn-in', 'glossary'), '/bn-in/শব্দকোষ/');
	assert.equal(pathForLocale('/en-us/the-7-habits-of-highly-effective-people/', 'de-de'), '/de-de/die-7-wege-zur-effektivität/');
	assert.equal(pathForLocale('/en-us/chat/', 'en-us'), '/en-us/chat/');
	assert.equal(pathForLocale('/en-us/chat/', 'cy-gb'), '/cy-gb/sgwrsio/');
	assert.equal(topicPath('cy-gb', 'glossary'), '/cy-gb/geirfa/');
	assert.equal(topicPath('en-us', 'nope'), null);
	assert.equal(pathForLocale('/cy-gb/normau-t%C3%AEm-gan-esther-derby/', 'en-gb'), '/en-gb/team-norms-by-esther-derby/');
	assert.equal(pathForLocale('/', 'en-us'), '/en-us/');
});

test('search', () => {
	const index = {
		records: [
			{ id: 'a', title: 'Meetings', url: '/en-us/meetings/', headings: ['Agenda'], text: 'Set the stage.' },
			{ id: 'b', title: 'Chat', url: '/en-us/chat/', headings: [], text: 'Prefer topic channels to meetings.' }
		]
	};
	assert.deepEqual(search(index, 'meetings').map((x) => x.id), ['a', 'b']);
	assert.deepEqual(search(index, 'agenda').map((x) => x.id), ['a']);
	assert.deepEqual(search(index, 'nothing here'), []);
	assert.equal(queryFromSearch('?team%20norms'), 'team norms');
	assert.equal(queryFromSearch('?bad%'), 'bad%');
});
