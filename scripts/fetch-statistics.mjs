/**
 * 総務省統計局 統計ダッシュボード WebAPI からインフラ関連指標（全国・都道府県別・年次）を
 * 再取得し、public/data/statistics.json を更新する。
 * 利用条件: 公共データ利用規約（第1.0版）（PDL1.0）。出典表示のうえ利用。
 * 実行: node scripts/fetch-statistics.mjs
 * 値がない年・地域は掲載しない（0で埋めない）。
 */
import { readFile, writeFile } from 'node:fs/promises';

const API = 'https://dashboard.e-stat.go.jp/api/1.0/Json/getData';
const RETRIEVED_AT = '2026-12-21';

// 2026-12-21にAPIで実在を確認した追加指標（道路種別・舗装種別・水道種別・下水道排水区域）
const NEW_INDICATORS = [
  ['1001020100000010020', '道路実延長（主要道路）', 'km'],
  ['1001020100000010040', '道路実延長（主要地方道）', 'km'],
  ['1001020100000010050', '道路実延長（一般都道府県道）', 'km'],
  ['1001020101000010010', '舗装道路実延長（主要道路）', 'km'],
  ['1001020101000010020', '舗装道路実延長（一般国道）', 'km'],
  ['1001020101000010030', '舗装道路実延長（主要地方道）', 'km'],
  ['1001020101000010040', '舗装道路実延長（一般都道府県道）', 'km'],
  ['1001020101000010050', '舗装道路実延長（市町村道）', 'km'],
  ['0904010100000010020', '簡易水道給水人口', '人'],
  ['0904010100000010030', '専用水道給水人口', '人'],
  ['0904020300000010010', '下水道排水区域人口', '人'],
];

const asArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

async function fetchIndicator(code, rank) {
  const url = new URL(API);
  for (const [k, v] of Object.entries({
    Lang: 'JP', IndicatorCode: code, Cycle: '3', RegionalRank: rank,
    IsSeasonalAdjustment: '1', MetaGetFlg: 'Y',
  })) url.searchParams.set(k, v);
  const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`${code} rank${rank}: HTTP ${res.status}`);
  const json = await res.json();
  const root = json.GET_STATS;
  // 全国（rank2）または都道府県（rank3）のどちらか一方しかない指標があるため、
  // 片方の取得失敗は空として扱い、両方空の場合だけ呼び出し側でエラーにする。
  if (String(root?.RESULT?.status) !== '0') return [];
  const rows = [];
  for (const obj of asArray(root.STATISTICAL_DATA?.DATA_INF?.DATA_OBJ)) {
    const v = obj.VALUE;
    if (String(v['@indicator']) !== code) continue;
    const m = /^(\d{4})CY00$/.exec(String(v['@time']));
    if (!m) continue;
    const regionCode = String(v['@regionCode']);
    const region = regionCode === '00000' ? 0 : Number(regionCode.slice(0, 2));
    if (!(region >= 0 && region <= 47)) continue;
    const text = String(v.$ ?? '').replaceAll(',', '').trim();
    if (text === '') continue;
    const num = Number(text);
    if (!Number.isFinite(num)) continue;
    rows.push([region, Number(m[1]), num]);
  }
  return rows;
}

const statsPath = new URL('../public/data/statistics.json', import.meta.url);
const data = JSON.parse(await readFile(statsPath, 'utf8'));
const wanted = data.indicators.map((i) => [i.code, i.name, i.unit]);
for (const ind of NEW_INDICATORS) {
  if (!wanted.some(([code]) => code === ind[0])) wanted.push(ind);
}

const indicators = [];
const rows = [];
for (const [code, name, unit] of wanted) {
  const idx = indicators.length;
  const national = await fetchIndicator(code, '2');
  const prefectures = await fetchIndicator(code, '3');
  let all = [...national, ...prefectures];
  if (!all.length) {
    // APIで取得できなくなった既存指標は、収録済みデータを保持する（欠落させない）。
    const oldIdx = data.indicators.findIndex((i) => i.code === code);
    if (oldIdx < 0) throw new Error(`${name} (${code}): データ0件`);
    all = data.rows.filter((r) => r[0] === oldIdx).map((r) => [r[1], r[2], r[3]]);
    console.log(name, 'API取得不可のため既存', all.length, '件を保持');
  }
  const years = all.map((r) => r[1]);
  indicators.push({ code, name, unit, from: Math.min(...years), to: Math.max(...years) });
  for (const [region, year, value] of all) rows.push([idx, region, year, value]);
  console.log(name, all.length, '件', Math.min(...years), '-', Math.max(...years));
}
rows.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);

data.indicators = indicators;
data.rows = rows;
data.total = rows.length;
data.retrievedAt = RETRIEVED_AT;
await writeFile(statsPath, JSON.stringify(data));

const metaPath = new URL('../public/data/meta.json', import.meta.url);
const meta = JSON.parse(await readFile(metaPath, 'utf8'));
meta.totals.statistics = rows.length;
await writeFile(metaPath, JSON.stringify(meta));

console.log(`合計 ${indicators.length}指標・${rows.length}件（取得日 ${RETRIEVED_AT}）`);
