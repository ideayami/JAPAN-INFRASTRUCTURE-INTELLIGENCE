import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('未確認と未取得の表示がある', () => {
  assert.match(main, /未確認/);
  assert.match(main, /未取得/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /mlit\.go\.jp/);
  assert.match(main, /data\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('実データJSONが存在し件数がある', () => {
  const meta = JSON.parse(readFileSync(new URL('../public/data/meta.json', import.meta.url), 'utf8'));
  assert.ok(meta.totals.stations > 10000);
  assert.ok(meta.totals.bridges > 10000);
  assert.ok(meta.totals.busStops > 200000);
  assert.equal(meta.prefectures.length, 47);
  const stations = JSON.parse(readFileSync(new URL('../public/data/stations.json', import.meta.url), 'utf8'));
  assert.equal(stations.rows.length, meta.totals.stations);
});
test('出典と利用条件の表示がある', () => {
  assert.match(main, /CC BY 4\.0/);
  assert.match(main, /ODbL/);
  assert.match(main, /国土数値情報/);
});
test('公式統計とトンネル実データがある', () => {
  const stats = JSON.parse(readFileSync(new URL('../public/data/statistics.json', import.meta.url), 'utf8'));
  assert.equal(stats.indicators.length, 31);
  assert.equal(stats.rows.length, stats.total);
  assert.ok(stats.total > 46000);
  assert.equal(stats.retrievedAt, '2026-12-21');
  assert.match(stats.license, /PDL1\.0/);
  const tunnels = JSON.parse(readFileSync(new URL('../public/data/osm-tunnels.json', import.meta.url), 'utf8'));
  const meta = JSON.parse(readFileSync(new URL('../public/data/meta.json', import.meta.url), 'utf8'));
  assert.equal(tunnels.rows.length, meta.totals.tunnels);
  assert.ok(meta.totals.tunnels > 1000);
});
test('地域比較と老朽化統計とCSV・ブックマーク保存がある', () => {
  assert.match(main, /renderCompare/);
  assert.match(main, /全国比/);
  assert.match(main, /damDecadeChart/);
  assert.match(main, /劣化状態ではありません/);
  assert.match(main, /絞り込み結果をCSVで保存/);
  assert.match(main, /施設データ検索から保存/);
});

test('公式統計31指標と要約表示がある', () => {
  assert.match(main, /31指標/);
  assert.match(main, /前年比/);
  assert.match(main, /全国比/);
});

test('災害関連情報と施設詳細とブックマークCSVがある', () => {
  assert.match(main, /renderDisaster/);
  assert.match(main, /disaportal\.gsi\.go\.jp/);
  assert.match(main, /本サイトは警報を発令する機関ではありません/);
  assert.match(main, /施設詳細：/);
  assert.match(main, /点検結果・修繕・更新情報：このデータセットには含まれていないため未取得/);
  assert.match(main, /ブックマークをCSVで保存/);
});

test('老朽化・点検ガイドと統計グラフと施設検索の並び替えがある', () => {
  assert.match(main, /renderAging/);
  assert.match(main, /建設後50年以上経過する割合/);
  assert.match(main, /sogoseisaku\/maintenance\/02research\/02_01\.html/);
  assert.match(main, /将来推計であり、実測値ではありません/);
  assert.match(main, /推移グラフ/);
  assert.match(main, /10年前/);
  assert.match(main, /都道府県順/);
});
