// Lesson benchmark: node scripts/lesson-check.mjs [--min=85] [slug...]
// Scores every lesson in src/content/docs/fa/learn/** (and checks its en twin). Rubric: docs/ai/LESSON_BENCHMARK.md
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'src/content/docs');
const min = Number((process.argv.find((a) => a.startsWith('--min=')) || '--min=85').split('=')[1]);
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));

const W = { frontmatter: 6, words: 8, sections: 4, hook: 4, myth: 6, example: 8, formula: 4, asks: 10, think: 5, spoiler: 3, tools: 6, mission: 8, visual: 5, cover: 3, sources: 6, mistakes: 4, cta: 3, warning: 3, parity: 4 };
if (Object.values(W).reduce((a, b) => a + b, 0) !== 100) throw new Error('weights must sum to 100');

function walk(d) { return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])); }
function split(src) { const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/); return { fm: m ? m[1] : '', body: m ? m[2] : src }; }
// counts prose + the visible text inside component props (questions, options, why, cards, mission items)
const words = (body) => (body.replace(/^import .*$/gm, '').replace(/<svg[\s\S]*?<\/svg>/g, ' ')
  .replace(/<[^>]+>/g, (m) => ' ' + (m.match(/'[^']*'|"[^"]*"/g) || []).filter((x) => /\s/.test(x)).join(' ') + ' ')
  .match(/[\p{L}\p{N}\u200c]+/gu) || []).length;
const blocks = (body, tag) => [...body.matchAll(new RegExp(`<${tag}\\b[\\s\\S]*?(?:\\/>|<\\/${tag}>)`, 'g'))].map((m) => m[0]);
const ids = (body) => ['Ask', 'Think', 'Mission', 'Cards'].flatMap((t) => blocks(body, t).map((b) => `${t}:${b.match(/id="([^"]+)"/)?.[1]}`)).sort();
const h2 = (body) => (body.match(/^## .+$/gm) || []).length;

function score(file, lang) {
  const src = fs.readFileSync(file, 'utf8');
  const { fm, body } = split(src);
  const s = {}; const notes = [];
  const set = (k, ok, frac = ok ? 1 : 0, note) => { s[k] = Math.round(W[k] * Math.max(0, Math.min(1, frac)) * 10) / 10; if (frac < 1 && note) notes.push(note); };

  const need = ['title', 'description', 'path', 'engineLink', 'concepts', 'sidebar'];
  const okFm = need.every((k) => new RegExp(`^${k}:`, 'm').test(fm)) && (fm.match(/^description:\s*(.+)$/m)?.[1] || '').length >= 50 && (fm.match(/concepts:\s*\[([^\]]*)\]/)?.[1].split(',').length || 0) >= 3;
  set('frontmatter', okFm, okFm ? 1 : 0, 'frontmatter incomplete (title, description>=50 chars, path, engineLink, concepts>=3, sidebar.order)');
  const wc = words(body); const target = lang === 'fa' ? 1500 : 1250;
  set('words', wc >= target, wc / target, `words ${wc}/${target}`);
  const hs = h2(body); set('sections', hs >= 6, hs / 6, `sections ${hs}/6`);
  const head = body.split('\n').slice(0, 30).join('\n');
  set('hook', /<Say|<Ask|type="story"/.test(head), undefined, 'no hook (Say/Ask/story) in the first lines');
  set('myth', /<Callout[^>]*type="myth"/.test(body), undefined, 'no myth callout');
  const ex = blocks(body, 'Callout').filter((b) => /type="example"/.test(b) && /[0-9۰-۹]/.test(b));
  set('example', ex.length >= 1, ex.length >= 2 ? 1 : ex.length ? 0.75 : 0, 'needs worked example(s) with numbers (2 for full marks)');
  set('formula', /<Callout[^>]*type="formula"/.test(body) || /^\|.+\|$/m.test(body), undefined, 'no formula callout or table');
  const asks = blocks(body, 'Ask'); const polls = asks.filter((a) => /type="poll"/.test(a)).length; const quizzes = asks.length - polls;
  const quizOk = asks.filter((a) => !/type="poll"/.test(a)).every((a) => (a.match(/\{\s*text:/g) || []).length === (a.match(/why:/g) || []).length);
  set('asks', asks.length >= 4 && polls >= 1 && quizzes >= 2 && quizOk, (Math.min(asks.length, 4) / 4) * 0.5 + (polls >= 1 ? 0.15 : 0) + (quizzes >= 2 ? 0.2 : 0) + (quizOk ? 0.15 : 0), `Ask: total ${asks.length}/4, polls ${polls}/1, quizzes ${quizzes}/2, every quiz option has why=${quizOk}`);
  set('think', /<Think\b/.test(body), undefined, 'no Think');
  set('spoiler', /<Spoiler\b/.test(body), undefined, 'no Spoiler');
  const tools = ['Calc', 'Cards', 'Worksheet'].filter((t) => new RegExp(`<${t}\\b`).test(body)).length;
  set('tools', tools === 3, tools / 3, `tools ${tools}/3 (Calc, Cards, Worksheet)`);
  const ms = blocks(body, 'Mission')[0]; const items = ms ? (ms.match(/items=\{\[([\s\S]*?)\]\}/)?.[1].match(/'[^']+'/g) || []).length : 0;
  set('mission', items >= 5, items / 5, `Mission items ${items}/5`);
  const fig = /<Figure\b/.test(body) && /<svg\b/.test(body);
  set('visual', fig, undefined, 'no Figure with inline SVG infographic');
  set('cover', /<Pic\b/.test(body), undefined, 'no cover Pic');
  const src2 = body.split(/^## (?:منابع|Sources)\s*$/m)[1]; const refs = src2 ? (src2.match(/^- .+$/gm) || []).length : 0;
  set('sources', refs >= 4, refs / 4, `Sources ${refs}/4`);
  set('mistakes', /^## (?:خطاهای رایج|Common mistakes)\s*$/m.test(body), undefined, 'no Common mistakes section');
  set('cta', /<StudioCTA\b/.test(body), undefined, 'no StudioCTA');
  set('warning', /<Callout[^>]*type="warning"/.test(body), undefined, 'no warning callout');
  return { s, notes, wc, ids: ids(body), h2: hs };
}

const files = walk(path.join(ROOT, 'fa/learn')).filter((f) => f.endsWith('.mdx')).filter((f) => !only.length || only.some((o) => f.includes(o)));
let bad = 0;
console.log('lesson'.padEnd(34), 'fa'.padStart(4), 'en'.padStart(4), ' words(fa/en)');
for (const f of files) {
  const rel = path.relative(path.join(ROOT, 'fa'), f);
  const fa = score(f, 'fa');
  const enFile = path.join(ROOT, 'en', rel);
  let en = null, parityOk = false;
  if (fs.existsSync(enFile)) { en = score(enFile, 'en'); parityOk = JSON.stringify(fa.ids) === JSON.stringify(en.ids) && fa.h2 === en.h2; }
  fa.s.parity = parityOk ? W.parity : 0; if (en) en.s.parity = parityOk ? W.parity : 0;
  const tot = (x) => Math.round(Object.values(x.s).reduce((a, b) => a + b, 0));
  const tf = tot(fa), te = en ? tot(en) : 0;
  const flag = tf >= min && te >= min ? 'PASS' : 'FAIL'; if (flag === 'FAIL') bad++;
  console.log(rel.replace(/\.mdx$/, '').padEnd(34), String(tf).padStart(4), String(te).padStart(4), ` ${fa.wc}/${en?.wc ?? '-'}`, flag);
  if (flag === 'FAIL') { [...fa.notes.map((n) => 'fa: ' + n), ...(en ? en.notes.map((n) => 'en: ' + n) : ['en: twin missing']), ...(parityOk ? [] : ['parity: ids/sections differ'])].forEach((n) => console.log('   -', n)); }
}
console.log(bad ? `\n${bad} lesson(s) below ${min}` : `\nAll lessons pass (min ${min}).`);
process.exit(bad ? 1 : 0);
