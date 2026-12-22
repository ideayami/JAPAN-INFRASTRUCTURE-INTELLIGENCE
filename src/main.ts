import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
interface CategoryInfo { name: string; summary: string; source: string; url: string }
const CONFIRMED = '確認日：2026年12月20日／確認状態：公式情報で確認';
const PROJECTS: CategoryInfo[] = [
  { name: '道路整備事業', summary: '道路管理者は橋梁・トンネル・道路附属物等を5年に1回、近接目視を基本に点検し、健全性を4段階（Ⅰ～Ⅳ）で診断して必要な措置を講じる仕組みが公式資料で確認できます。個別事業の進捗は各道路管理者の公表情報で確認してください。', source: '国土交通省「各分野の維持管理におけるメンテナンスサイクルの概要」', url: 'https://www.mlit.go.jp/common/001217590.pdf' },
  { name: '橋梁更新事業', summary: '橋梁は定期点検要領に基づき近接目視を基本に点検し、必要に応じて触診・打音等の非破壊検査を併用します。診断結果に応じた修繕・更新が個別施設計画で進められます。', source: '国土交通省「各分野の維持管理におけるメンテナンスサイクルの概要」', url: 'https://www.mlit.go.jp/common/001217590.pdf' },
  { name: '上下水道更新事業', summary: '国土交通省は水道施設の耐震化推進を公表しており、施設更新に合わせて耐震性のある施設へ換えていく方針と、重要度・優先度を考慮した計画的耐震化への助言・指導が確認できます。', source: '国土交通省「水道施設の耐震化の推進」', url: 'https://www.mlit.go.jp/mizukokudo/watersupply/stf_seisakunitsuite_bunya_topics_bukyoku_kenkou_suido_taishin_index.html' },
  { name: '河川改修事業', summary: '流域治水対策として河道掘削、堤防整備・強化、耐震対策、ダムの事前放流、ダム・遊水地整備等を実施することが公式成果事例で確認できます。', source: '内閣官房「防災・減災、国土強靱化のための5か年加速化対策 成果事例」', url: 'https://www.cas.go.jp/jp/seisaku/kokudo_kyoujinka/kouhou/5kanen-seika/pdf/06_chapter3-1-1.pdf' },
  { name: '防災・減災事業', summary: '5か年加速化対策では流域治水、交通ネットワーク・ライフライン維持、予防保全型インフラメンテナンスへの転換、デジタル化などが対策として整理されています。', source: '内閣官房「防災・減災、国土強靱化のための5か年加速化対策 成果事例」', url: 'https://www.cas.go.jp/jp/seisaku/kokudo_kyoujinka/kouhou/5kanen-seika/pdf/06_chapter3-1-1.pdf' },
  { name: '公共施設更新事業', summary: '公共施設等総合管理計画と個別施設計画により、対象施設・計画期間・優先順位・対策内容と時期・対策費用を定めて更新・長寿命化を進める体系が公式資料で確認できます。', source: '国土交通省関東地方整備局「長寿命化修繕計画（個別施設計画）の策定状況」', url: 'https://www.ktr.mlit.go.jp/ktr_content/content/000894954.pdf' },
  { name: '通信インフラ整備事業', summary: '総務省のデジタル田園都市国家インフラ整備計画（改訂版）では、光ファイバ未整備地域の解消、5G整備、データセンター・海底ケーブル、Beyond 5Gの取組が示されています。', source: '総務省「デジタル田園都市国家インフラ整備計画（改訂版）」', url: 'https://www.soumu.go.jp/main_content/000877890.pdf' },
  { name: 'エネルギーインフラ整備事業', summary: '資源エネルギー庁資料では、脱炭素電源の活用と電力需要増に対応するため、地域間連系線や地内基幹系統など送配電網整備の加速が課題として示されています。個別設備の詳細は掲載しません。', source: '資源エネルギー庁「GX実現に向けた系統整備のあり方について」', url: 'https://www.cas.go.jp/jp/seisaku/gx_jikkou_kaigi/sangyoritchi_wg/dai5/shiryo2.pdf' },
  { name: '港湾・空港整備事業', summary: '国土交通省資料では、港湾施設・空港土木施設も点検対象として整理され、空港土木施設は滑走路・誘導路・エプロン等が3年に1回、その他施設が5年に1回の点検頻度として示されています。', source: '国土交通省「インフラ老朽化対策の取り組み」', url: 'https://www.mlit.go.jp/sogoseisaku/kanminrenkei/content/001972965.pdf' },
];
const TECHNOLOGIES: CategoryInfo[] = [
  { name: '橋梁点検技術', summary: '橋梁点検の新技術として、ドローンやポールカメラによる近接目視点検支援、画像計測、AIによるひびわれ検出などがNETIS性能カタログ資料で確認できます。', source: '国土交通省中国地方整備局「橋梁点検の新技術」', url: 'https://www.cgr.mlit.go.jp/cmc/common/img/technical_support/new_technology/tenken240401.pdf' },
  { name: '非破壊検査', summary: '非破壊検査は物を壊さずに内部・表面のきずや劣化を調べる技術で、超音波・磁粉・浸透・渦流・放射線透過などの試験法が研修資料で確認できます。', source: '国土交通省中国地方整備局「非破壊検査技術」研修資料', url: 'https://www.cgr.mlit.go.jp/cmc/common/img/training/repair2021/text_repair2021_09.pdf' },
  { name: '遠隔点検', summary: '近畿道路メンテナンスセンターでは、NETIS登録技術や点検支援技術性能カタログ掲載技術を活用し、近接目視と同等の評価が行えると判断して点検効率化に使っている事例が確認できます。', source: '国土交通省近畿地方整備局 近畿道路メンテナンスセンター「技術資料」', url: 'https://www.kkr.mlit.go.jp/rd_mainte/documentation/index.html' },
  { name: 'ドローン点検', summary: '水中ドローン、狭小空間専用ドローン、360度周囲認識ドローン等を用いた橋梁点検支援技術の活用事例が公式ページで確認できます。', source: '国土交通省近畿地方整備局 近畿道路メンテナンスセンター「技術資料」', url: 'https://www.kkr.mlit.go.jp/rd_mainte/documentation/index.html' },
  { name: 'AI画像解析', summary: 'ドローン撮影画像へのAI画像解析によるひびわれ抽出や、写真からひび割れを自動検出・幅計測する技術の活用事例が公式ページで確認できます。最終判断は技術者が行います。', source: '国土交通省近畿地方整備局 近畿道路メンテナンスセンター「技術資料」', url: 'https://www.kkr.mlit.go.jp/rd_mainte/documentation/index.html' },
  { name: 'センサー技術', summary: '社会インフラのモニタリング技術として、センサやITを活用して状態を効率的に把握する新技術の開発・導入と現場実証が国土交通省資料で確認できます。', source: '国土交通省「社会インフラのモニタリング技術」', url: 'https://www.mlit.go.jp/common/001176660.pdf' },
  { name: '劣化診断技術', summary: '橋梁・トンネル等の健全性はⅠ健全、Ⅱ予防保全段階、Ⅲ早期措置段階、Ⅳ緊急措置段階の4段階で診断する区分が公式資料で確認できます。建設年度だけで劣化は判断しません。', source: '国土交通省「各分野の維持管理におけるメンテナンスサイクルの概要」', url: 'https://www.mlit.go.jp/common/001217590.pdf' },
  { name: '長寿命化技術', summary: 'インフラ長寿命化計画（行動計画）と個別施設計画を核に、定期点検・診断、修繕・更新、情報記録・活用のメンテナンスサイクルを構築する方針が公式資料で確認できます。', source: '国土交通省関東地方整備局「長寿命化修繕計画（個別施設計画）の策定状況」', url: 'https://www.ktr.mlit.go.jp/ktr_content/content/000894954.pdf' },
  { name: '耐震補強技術', summary: '橋梁補修の新技術資料では、地震力を低減する粘性ダンパー、変位制限装置、炭素繊維シートによるコンクリート補修・補強など耐震・補強技術が確認できます。', source: '国土交通省中国地方整備局「橋梁補修（措置）の新技術」', url: 'https://www.cgr.mlit.go.jp/cmc/common/img/technical_support/new_technology/soti211001.pdf' },
  { name: '新しい建設材料', summary: '炭素繊維シートや炭素繊維集成板を接着してコンクリート構造物を補修・補強する工法など、新材料を用いた措置技術が公式資料で確認できます。適用可否は専門技術者の判断が必要です。', source: '国土交通省中国地方整備局「橋梁補修（措置）の新技術」', url: 'https://www.cgr.mlit.go.jp/cmc/common/img/technical_support/new_technology/soti211001.pdf' },
];
const CATEGORIES = ['道路','橋梁','トンネル','鉄道・交通施設','上水道','下水道','河川・治水','電力（公開情報）','通信（公開情報）','港湾','空港','公共施設','ごみ処理・清掃','防災施設'];

interface DatasetDef {
  key: string;
  label: string;
  file: string;
  prefIndex: number;
  latIndex: number;
  lonIndex: number;
  source: string;
  license: string;
  period: string;
  note: string;
}

const KSJ = '国土交通省 国土数値情報ダウンロードサイト';
const OSM_SOURCE = 'OpenStreetMap contributors（Overpass API経由で取得）';
const OSM_LICENSE = 'ODbL 1.0（出典表示・継承）';
const OSM_NOTE = '都道府県は座標から判定しました（境界付近・海上施設は近接判定の場合があります）。名称のない施設と日本国外の施設は除外しています。運営者・建設年等が空欄のものは「未確認」と表示します。建設年度だけで劣化状態は判断しません。';

const DATASETS: DatasetDef[] = [
  { key: 'stations', label: '鉄道駅', file: 'stations.json', prefIndex: 4, latIndex: 5, lonIndex: 6,
    source: `${KSJ}「鉄道（N02）」`, license: 'CC BY 4.0（出典表示）', period: '2025年12月31日時点／2026年12月20日取得',
    note: '駅と路線の組み合わせごとに1件です（同名駅グループは9,046件、路線は596件）。都道府県は代表点の座標から判定しました。' },
  { key: 'airports', label: '空港', file: 'airports.json', prefIndex: 6, latIndex: 7, lonIndex: 8,
    source: `${KSJ}「空港（C28）」`, license: '商用可（出典・加工者表示のうえ再配布可）', period: '2021年12月31日時点／2026年12月20日取得',
    note: '全国の公共用空港・飛行場です。運用時間などの最新情報は各空港の公式情報で確認してください。' },
  { key: 'express-bus', label: '高速バス停留所', file: 'express-bus.json', prefIndex: 3, latIndex: 4, lonIndex: 5,
    source: `${KSJ}「高速バス停留所（P36）」`, license: 'CC BY 4.0（出典表示）', period: '2023年度（概ね2023年11月時点）／2026年12月20日取得',
    note: '高速バス路線で利用されている停留所です。系統数は原データに登録された系統の数です。' },
  { key: 'public-offices', label: '市町村役場等', file: 'public-offices.json', prefIndex: 3, latIndex: 4, lonIndex: 5,
    source: `${KSJ}「市町村役場等及び公的集会施設（P05）」`, license: 'CC BY 4.0（出典表示）', period: '2022年4月時点／2026年12月20日取得',
    note: '本庁・支所等・行政サービス施設のみを一覧掲載しています（公民館・集会施設を含む全施設は79,532件で、件数のみ統計ページに掲載）。' },
  { key: 'osm-dams', label: 'ダム', file: 'osm-dams.json', prefIndex: 2, latIndex: 3, lonIndex: 4,
    source: OSM_SOURCE, license: OSM_LICENSE, period: '2026年12月20日取得', note: OSM_NOTE },
  { key: 'osm-bridges', label: '橋梁', file: 'osm-bridges.json', prefIndex: 2, latIndex: 3, lonIndex: 4,
    source: OSM_SOURCE, license: OSM_LICENSE, period: '2026年12月20日取得', note: `名称が登録された橋梁（man_made=bridge）のみです。${OSM_NOTE}` },
  { key: 'osm-lighthouses', label: '灯台', file: 'osm-lighthouses.json', prefIndex: 2, latIndex: 3, lonIndex: 4,
    source: OSM_SOURCE, license: OSM_LICENSE, period: '2026年12月20日取得', note: `名称が登録された灯台のみです（名称未登録の灯火は件数のみ統計に含めていません）。${OSM_NOTE}` },
  { key: 'osm-water', label: '浄水場・給水施設', file: 'osm-water.json', prefIndex: 2, latIndex: 3, lonIndex: 4,
    source: OSM_SOURCE, license: OSM_LICENSE, period: '2026年12月20日取得', note: OSM_NOTE },
  { key: 'osm-sewage', label: '下水処理・廃棄物処理', file: 'osm-sewage.json', prefIndex: 2, latIndex: 3, lonIndex: 4,
    source: OSM_SOURCE, license: OSM_LICENSE, period: '2026年12月20日取得', note: OSM_NOTE },
  { key: 'osm-ports', label: '港湾施設', file: 'osm-ports.json', prefIndex: 2, latIndex: 3, lonIndex: 4,
    source: OSM_SOURCE, license: OSM_LICENSE, period: '2026年12月20日取得', note: OSM_NOTE },
  { key: 'osm-tunnels', label: 'トンネル', file: 'osm-tunnels.json', prefIndex: 3, latIndex: 4, lonIndex: 5,
    source: OSM_SOURCE, license: OSM_LICENSE, period: '2026年12月20日取得',
    note: `名称が登録されたトンネル（tunnel=yes）を名称・種別・都道府県ごとに集約しました（区間数は原データの区間数、座標は区間中心の平均）。海上トンネルなど都道府県を判定できない区間は除外しています。建設年度だけで劣化状態は判断しません。${OSM_NOTE}` },
];

interface Meta {
  generatedAt: string;
  prefectures: string[];
  totals: Record<string, number>;
  aggregates: Record<string, { total: number; byPref?: Record<string, number>; byType?: Record<string, number>; byPurpose?: Record<string, number>; byDecade?: Record<string, number> }>;
  prefStats: Record<string, Record<string, number>>;
}

let metaCache: Meta | null = null;
async function loadMeta(): Promise<Meta> {
  if (metaCache) return metaCache;
  const res = await fetch('data/meta.json');
  if (!res.ok) throw new Error('データの読み込みに失敗しました');
  metaCache = (await res.json()) as Meta;
  return metaCache;
}

const datasetCache = new Map<string, { fields: string[]; rows: unknown[][] }>();
async function loadDataset(def: DatasetDef): Promise<{ fields: string[]; rows: unknown[][] }> {
  const cached = datasetCache.get(def.key);
  if (cached) return cached;
  const res = await fetch(`data/${def.file}`);
  if (!res.ok) throw new Error('データの読み込みに失敗しました');
  const data = (await res.json()) as { fields: string[]; rows: unknown[][] };
  datasetCache.set(def.key, data);
  return data;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function fmt(n: number | undefined): string {
  return n === undefined ? '未確認' : n.toLocaleString('ja-JP');
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN INFRASTRUCTURE INTELLIGENCE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/data">施設データ検索</a>
        <a href="#/stats">都道府県別統計</a>
        <a href="#/statistics">公式統計（時系列）</a>
        <a href="#/regions">地域別</a>
        <a href="#/compare">地域比較</a>
        <a href="#/disaster">災害関連情報</a>
        <a href="#/aging">老朽化・点検</a>
        <a href="#/projects">整備・更新事業</a>
        <a href="#/technologies">インフラ技術</a>
        <a href="#/bookmarks">ブックマーク</a>
        <a href="#/ai">AIインフラ相談</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN INFRASTRUCTURE INTELLIGENCE — 全国インフラ情報・維持管理インテリジェンス</p>
    <p>出典：国土交通省 国土数値情報ダウンロードサイト（CC BY 4.0／商用可データ）／ © OpenStreetMap contributors（ODbL）</p>
    <p>開発・運用は完全無料です。出典・取得日・対象期間・利用条件を表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '重要インフラの非公開設備情報・脆弱性情報は収集・公開しません。建設年度だけで劣化状態を判断せず、点検結果や管理者の公表情報と区別して表示します。AI単独で施設の安全性は判定しません。');
}

interface Bookmark { title: string; kind: string; note: string }
function loadBookmarks(): Bookmark[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-infrastructure-intelligence:bookmarks') ?? '[]') as Bookmark[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

const SOURCES = [
  { name: '国土交通省', url: 'https://www.mlit.go.jp/', note: 'インフラ整備・維持管理の公式情報' },
  { name: '国土数値情報ダウンロードサイト', url: 'https://nlftp.mlit.go.jp/ksj/', note: '鉄道・空港・バス停・役場等の公式データ（利用条件はデータごとに表示）' },
  { name: '国土地理院', url: 'https://www.gsi.go.jp/', note: '地図・地理情報' },
  { name: 'data.go.jp', url: 'https://www.data.go.jp/', note: '政府オープンデータ' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '地域統計' },
  { name: 'OpenStreetMap', url: 'https://www.openstreetmap.org/copyright', note: 'ダム・橋梁・灯台・浄水場等の公開地図データ（ODbL）' },
  { name: 'ハザードマップポータルサイト', url: 'https://disaportal.gsi.go.jp/', note: '洪水・土砂災害・津波等の災害リスク情報（国土交通省・国土地理院）' },
  { name: '気象庁', url: 'https://www.jma.go.jp/jma/kishou/know/bosai/doshakeikai.html', note: '土砂キキクル等、防災気象情報の公式説明' },
];

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全国の社会インフラを、可視化する'), notice());
  const summary = el('div', 'card-grid');
  summary.append(el('p', '', '実データを読み込んでいます…'));
  page.append(summary);
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['施設データ検索', '鉄道駅・空港・ダム・橋梁など実データの一覧・検索・都道府県絞り込み', '#/data'],
    ['都道府県別統計', '47都道府県の施設数・バス停数・集計表', '#/stats'],
    ['公式統計（時系列）', '道路延長・水道普及・下水道普及など公式統計31指標の全国・都道府県別推移', '#/statistics'],
    ['地域別インフラ情報', '都道府県ごとの施設数', '#/regions'],
    ['地域比較', '最大3都道府県の施設数を全国比とあわせて比較', '#/compare'],
    ['災害関連情報', 'ハザードマップ・防災気象情報・通行規制など公式情報への入口', '#/disaster'],
    ['老朽化・点検ガイド', '建設後50年以上の割合（公式推計）と分野別の点検制度', '#/aging'],
    ['整備・更新事業検索', '更新計画・整備事業の種類', '#/projects'],
    ['インフラ技術検索', '点検・補修・長寿命化技術', '#/technologies'],
    ['ブックマーク', '施設・事業を保存（このブラウザ内）', '#/bookmarks'],
    ['AIインフラ相談', '老朽化・維持管理の分析補助', '#/ai'],
    ['データソース', '出典・利用条件・取得日', '#/sources'],
    ['運用方針', '情報分類と無料運用', '#/about'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
  loadMeta().then((meta) => {
    const t = meta.totals;
    const listTotal = (t.stations ?? 0) + (t.airports ?? 0) + (t.expressBus ?? 0) + (t.publicOffices ?? 0)
      + (t.dams ?? 0) + (t.bridges ?? 0) + (t.lighthouses ?? 0) + (t.water ?? 0) + (t.sewage ?? 0) + (t.ports ?? 0) + (t.tunnels ?? 0);
    summary.replaceChildren();
    const stats: Array<[string, string]> = [
      [`${fmt(listTotal)}件`, '一覧掲載中の実データ（11分類）'],
      [`${fmt(t.statistics)}件`, '公式統計の時系列データ（31指標）'],
      [`${fmt(t.tunnels)}件`, '名称のあるトンネル区間'],
      [`${fmt(t.stations)}件`, '鉄道駅（路線別）'],
      [`${fmt(t.bridges)}件`, '名称のある橋梁'],
      [`${fmt(t.busStops)}か所`, 'バス停留所（都道府県別件数）'],
      [`${fmt(meta.aggregates.damKsj?.total)}件`, 'ダム公式集計（国土数値情報）'],
      [`${fmt(t.airports)}件`, '空港・飛行場'],
    ];
    for (const [value, label] of stats) {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
      summary.append(card);
    }
  }).catch(() => {
    summary.replaceChildren(el('p', '', '実データの読み込みに失敗しました。時間をおいて再読み込みしてください。'));
  });
}

function parseHashParams(): URLSearchParams {
  const hash = location.hash;
  const q = hash.indexOf('?');
  return new URLSearchParams(q >= 0 ? hash.slice(q + 1) : '');
}

function renderData(): void {
  const params = parseHashParams();
  let current: DatasetDef = DATASETS.find((d) => d.key === params.get('cat')) ?? (DATASETS[0] as DatasetDef);
  let prefFilter = Number(params.get('pref') ?? '0') || 0;
  let query = params.get('q') ?? '';
  let sortMode = 'default';
  let pageNo = 0;
  const PAGE_SIZE = 100;

  const page = el('section', '');
  page.append(el('h1', '', '施設データ検索（実データ）'), notice(),
    el('p', '', '公式・公開データから取得した施設一覧です。分類を選び、名称・運営者・路線名などで検索し、都道府県で絞り込めます。未確認の項目は「未確認」と表示し、数値は推測しません。'));

  const tabs = el('div', 'cat-tabs');
  const banner = el('div', 'source-banner');
  const filters = el('div', 'filter-row');
  const search = el('input', 'input');
  search.placeholder = '名称・運営者・路線名などで検索';
  search.setAttribute('aria-label', '施設を検索');
  search.value = query;
  const prefSelect = el('select', 'input');
  prefSelect.setAttribute('aria-label', '都道府県で絞り込み');
  const allOpt = el('option', '', 'すべての都道府県'); allOpt.value = '0'; prefSelect.append(allOpt);
  PREFECTURES.forEach((p, i) => {
    const opt = el('option', '', p); opt.value = String(i + 1); prefSelect.append(opt);
  });
  prefSelect.value = String(prefFilter);
  const sortSelect = el('select', 'input');
  sortSelect.setAttribute('aria-label', '並び替え');
  for (const [value, label] of [['default', '登録順'], ['name', '名称順'], ['pref', '都道府県順']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = value; sortSelect.append(opt);
  }
  filters.append(search, prefSelect, sortSelect);
  const resultInfo = el('p', 'meta');
  const detailPanel = el('div', 'card');
  detailPanel.hidden = true;
  const tableWrap = el('div', 'table-wrap');
  const pager = el('div', 'pager');
  const csvBtn = el('button', 'button secondary', '絞り込み結果をCSVで保存');
  csvBtn.type = 'button';
  page.append(tabs, banner, filters, resultInfo, csvBtn, detailPanel, tableWrap, pager);
  root.replaceChildren(page);

  let rows: unknown[][] = [];
  let fields: string[] = [];
  let filteredRows: unknown[][] = [];

  const drawTabs = () => {
    tabs.replaceChildren();
    for (const def of DATASETS) {
      const btn = el('button', def.key === current.key ? 'active' : '', def.label);
      btn.type = 'button';
      btn.addEventListener('click', () => { current = def; pageNo = 0; void load(); });
      tabs.append(btn);
    }
  };

  const drawTable = () => {
    const q = query.trim();
    const filtered = rows.filter((r) => {
      if (prefFilter && Number(r[current.prefIndex]) !== prefFilter) return false;
      if (!q) return true;
      return r.some((v, i) => i !== current.latIndex && i !== current.lonIndex && String(v ?? '').includes(q));
    });
    if (sortMode === 'name') filtered.sort((a, b) => String(a[0] ?? '').localeCompare(String(b[0] ?? ''), 'ja'));
    else if (sortMode === 'pref') filtered.sort((a, b) => Number(a[current.prefIndex] ?? 99) - Number(b[current.prefIndex] ?? 99) || String(a[0] ?? '').localeCompare(String(b[0] ?? ''), 'ja'));
    filteredRows = filtered;
    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (pageNo >= pages) pageNo = pages - 1;
    resultInfo.textContent = `${current.label}：全${fmt(rows.length)}件中 ${fmt(filtered.length)}件が該当（${pageNo + 1}／${pages}ページ）`;
    const table = el('table', 'data-table');
    const thead = el('thead'); const hrow = el('tr');
    fields.forEach((f, i) => {
      if (i === current.latIndex || i === current.lonIndex) return;
      hrow.append(el('th', '', i === current.prefIndex ? '都道府県' : f));
    });
    hrow.append(el('th', '', '地図'), el('th', '', '施設詳細'), el('th', '', 'ブックマーク'));
    thead.append(hrow);
    const tbody = el('tbody');
    for (const r of filtered.slice(pageNo * PAGE_SIZE, (pageNo + 1) * PAGE_SIZE)) {
      const tr = el('tr');
      r.forEach((v, i) => {
        if (i === current.latIndex || i === current.lonIndex) return;
        let text: string;
        if (i === current.prefIndex) text = PREFECTURES[Number(v) - 1] ?? '未確認';
        else text = v === '' || v === null || v === undefined ? '未確認' : String(v);
        tr.append(el('td', '', text));
      });
      const td = el('td');
      const lat = r[current.latIndex]; const lon = r[current.lonIndex];
      if (typeof lat === 'number' && typeof lon === 'number') {
        const link = el('a', '', '地図で見る');
        link.href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`;
        link.target = '_blank'; link.rel = 'noopener noreferrer';
        td.append(link);
      } else {
        td.textContent = '未確認';
      }
      tr.append(td);
      const dtd = el('td');
      const detailBtn = el('button', 'button secondary', '詳細');
      detailBtn.type = 'button';
      detailBtn.addEventListener('click', () => {
        detailPanel.replaceChildren();
        detailPanel.hidden = false;
        const name = String(r[0] ?? '名称未確認');
        detailPanel.append(el('h2', '', `施設詳細：${name}`),
          el('p', 'meta', `分類：${current.label}／出典：${current.source}／利用条件：${current.license}／対象期間・取得日：${current.period}`));
        const list = el('div', '');
        fields.forEach((f, i) => {
          if (i === current.latIndex || i === current.lonIndex) return;
          const v = r[i];
          const text = i === current.prefIndex
            ? (PREFECTURES[Number(v) - 1] ?? '未確認')
            : (v === '' || v === null || v === undefined ? '未確認' : String(v));
          list.append(el('p', '', `${i === current.prefIndex ? '都道府県' : f}：${text}`));
        });
        detailPanel.append(list,
          el('p', '', '点検結果・修繕・更新情報：このデータセットには含まれていないため未取得です。管理者（国・自治体・事業者）の公表情報で確認してください。建設年度が表示されても、それだけで劣化状態や安全性は判断できません。'),
          el('p', 'meta', '市民投稿や口コミは公式点検情報とは区別します。本サイトはAI単独で安全性・優先順位を確定しません。'));
        const closeBtn = el('button', 'button secondary', '詳細を閉じる');
        closeBtn.type = 'button';
        closeBtn.addEventListener('click', () => { detailPanel.hidden = true; });
        detailPanel.append(closeBtn);
        detailPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      dtd.append(detailBtn);
      tr.append(dtd);
      const btd = el('td');
      const saveBtn = el('button', 'button secondary', '保存');
      saveBtn.type = 'button';
      saveBtn.addEventListener('click', () => {
        const name = String(r[0] ?? '名称未確認');
        const prefName = PREFECTURES[Number(r[current.prefIndex]) - 1] ?? '都道府県未確認';
        const key = 'japan-infrastructure-intelligence:bookmarks';
        const items = loadBookmarks();
        if (items.some((x) => x.title === name && x.kind === current.label)) {
          saveBtn.textContent = '保存済み';
          return;
        }
        items.unshift({ title: name, kind: current.label, note: `${prefName}（施設データ検索から保存）` });
        localStorage.setItem(key, JSON.stringify(items));
        saveBtn.textContent = '保存済み';
      });
      btd.append(saveBtn);
      tr.append(btd);
      tbody.append(tr);
    }
    if (!filtered.length) {
      const tr = el('tr'); const td = el('td', '', '該当する施設がありません。');
      td.colSpan = fields.length; tr.append(td); tbody.append(tr);
    }
    table.append(thead, tbody);
    tableWrap.replaceChildren(table);
    pager.replaceChildren();
    const prev = el('button', 'button secondary', '前の100件'); prev.type = 'button';
    prev.disabled = pageNo === 0;
    prev.addEventListener('click', () => { pageNo -= 1; drawTable(); });
    const next = el('button', 'button secondary', '次の100件'); next.type = 'button';
    next.disabled = pageNo >= pages - 1;
    next.addEventListener('click', () => { pageNo += 1; drawTable(); });
    pager.append(prev, el('span', 'meta', `${pageNo + 1}／${pages}ページ`), next);
  };

  const load = async () => {
    detailPanel.hidden = true;
    drawTabs();
    banner.replaceChildren(
      el('p', '', `出典：${current.source}`),
      el('p', '', `利用条件：${current.license}　対象期間・取得日：${current.period}`),
      el('p', '', current.note),
    );
    resultInfo.textContent = 'データを読み込んでいます…';
    tableWrap.replaceChildren();
    try {
      const data = await loadDataset(current);
      fields = data.fields; rows = data.rows;
      drawTable();
    } catch {
      resultInfo.textContent = 'データの読み込みに失敗しました。時間をおいて再読み込みしてください。';
    }
  };

  csvBtn.addEventListener('click', () => {
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const head = fields.map((f, i) => (i === current.prefIndex ? '都道府県' : f));
    const lines = [`# 出典：${current.source}／利用条件：${current.license}／${current.period}`, head.map(esc).join(',')];
    for (const r of filteredRows) {
      lines.push(r.map((v, i) => esc(i === current.prefIndex ? (PREFECTURES[Number(v) - 1] ?? '未確認') : (v === '' || v === null || v === undefined ? '未確認' : v))).join(','));
    }
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `infrastructure-${current.key}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
  search.addEventListener('input', () => { query = search.value; pageNo = 0; drawTable(); });
  prefSelect.addEventListener('change', () => { prefFilter = Number(prefSelect.value); pageNo = 0; drawTable(); });
  sortSelect.addEventListener('change', () => { sortMode = sortSelect.value; pageNo = 0; drawTable(); });
  void load();
}

const STAT_COLUMNS: Array<[string, string]> = [
  ['stations', '鉄道駅'],
  ['airports', '空港'],
  ['expressBus', '高速バス停'],
  ['busStops', 'バス停留所'],
  ['publicOffices', '市町村役場等'],
  ['dams', 'ダム(OSM)'],
  ['bridges', '橋梁(OSM)'],
  ['lighthouses', '灯台(OSM)'],
  ['water', '浄水場等(OSM)'],
  ['sewage', '下水・廃棄物(OSM)'],
  ['ports', '港湾施設(OSM)'],
  ['tunnels', 'トンネル(OSM)'],
  ['damKsj', 'ダム集計(公式)'],
  ['portKsj', '港湾集計(公式)'],
  ['fishingPortKsj', '漁港集計(公式)'],
  ['roadsideKsj', '道の駅集計(公式)'],
  ['powerKsj', '発電施設集計(公式)'],
];

function aggregateTable(title: string, data: Record<string, number> | undefined, unit: string): HTMLElement {
  const wrap = el('div', '');
  wrap.append(el('h3', '', title));
  if (!data) { wrap.append(el('p', '', '集計データなし')); return wrap; }
  const tableWrap = el('div', 'table-wrap');
  const table = el('table', 'data-table');
  const thead = el('thead'); const hrow = el('tr');
  hrow.append(el('th', '', '区分'), el('th', 'num', `件数（${unit}）`));
  thead.append(hrow);
  const tbody = el('tbody');
  for (const [k, v] of Object.entries(data)) {
    const tr = el('tr');
    tr.append(el('td', '', k), el('td', 'num', fmt(v)));
    tbody.append(tr);
  }
  table.append(thead, tbody);
  tableWrap.append(table);
  wrap.append(tableWrap);
  return wrap;
}

function damDecadeChart(byDecade: Record<string, number> | undefined): HTMLElement {
  const wrap = el('div', '');
  wrap.append(el('h3', '', 'ダム竣工年代の分布（建設年度の集計であり、劣化状態ではありません）'));
  if (!byDecade) { wrap.append(el('p', '', '集計データなし')); return wrap; }
  const entries = Object.entries(byDecade)
    .map(([k, v]) => ({ label: k, year: Number.parseInt(k, 10), count: v }))
    .filter((e) => Number.isFinite(e.year))
    .sort((a, b) => a.year - b.year);
  const unknown = byDecade['未確認'] ?? 0;
  const known = entries.reduce((acc, e) => acc + e.count, 0);
  const before1980 = entries.filter((e) => e.year < 1980).reduce((acc, e) => acc + e.count, 0);
  const share = known ? ((before1980 / known) * 100).toFixed(1) : '未確認';
  wrap.append(el('p', '',
    `竣工年代が確認できたダムは${fmt(known)}件（未確認${fmt(unknown)}件）。うち1970年代以前に竣工したものは${fmt(before1980)}件で、確認できた件数の${share}%です。` +
    'これは建設年度の分布にすぎず、劣化や安全性を示すものではありません。実際の状態は定期点検結果と管理者の公表情報で確認してください。AI単独で修繕・更新の優先順位は確定しません。'));
  const max = Math.max(1, ...entries.map((e) => e.count));
  const chart = el('div', 'bar-chart');
  for (const e of entries) {
    const row = el('div', 'bar-row');
    const bar = el('div', 'bar');
    bar.style.width = `${Math.max(1, (e.count / max) * 100)}%`;
    row.append(el('span', 'bar-label', e.label), bar, el('span', 'bar-value', `${fmt(e.count)}件`));
    chart.append(row);
  }
  wrap.append(chart);
  return wrap;
}

function renderStats(): void {
  const page = el('section', '');
  page.append(el('h1', '', '都道府県別インフラ統計'), notice(),
    el('p', '', '一覧掲載データと公式集計から算出した都道府県別の件数です。算出方法：各データセットの都道府県（行政区域コード、または代表点座標からの判定）ごとに数えました。'));
  const container = el('div', '');
  container.append(el('p', '', '統計を読み込んでいます…'));
  page.append(container);
  root.replaceChildren(page);
  loadMeta().then((meta) => {
    container.replaceChildren();
    const banner = el('div', 'source-banner');
    banner.append(
      el('p', '', `出典：${KSJ}（鉄道・高速バス停留所・市町村役場等・バス停留所はCC BY 4.0、空港は商用可）／ © OpenStreetMap contributors（ODbL）`),
      el('p', '', 'ダム・港湾・漁港・道の駅・発電施設の公式データ（国土数値情報）は利用条件が「非商用（複製物の再配布を除く）」のため、個別一覧は掲載せず、空間演算による集計件数のみを掲載しています。個別情報は公式ページで確認してください。'),
      el('p', '', `取得日：2026年12月20日　バス停留所は全${fmt(meta.totals.busStops)}か所のため都道府県別件数のみ掲載しています。`),
    );
    container.append(banner);

    let sortKey = 'stations';
    const sortRow = el('div', 'filter-row');
    const sortSelect = el('select', 'input');
    sortSelect.setAttribute('aria-label', '並び替え');
    for (const [key, label] of STAT_COLUMNS) {
      const opt = el('option', '', `${label}の多い順`); opt.value = key; sortSelect.append(opt);
    }
    sortRow.append(sortSelect);
    const summary = el('div', 'source-banner');
    const tableWrap = el('div', 'table-wrap');
    container.append(el('h2', '', '都道府県別 件数表'), sortRow, tableWrap);

    const draw = () => {
      const table = el('table', 'data-table');
      const thead = el('thead'); const hrow = el('tr');
      hrow.append(el('th', '', '都道府県'));
      for (const [, label] of STAT_COLUMNS) hrow.append(el('th', 'num', label));
      thead.append(hrow);
      const tbody = el('tbody');
      const order = PREFECTURES.map((p, i) => ({ p, code: i + 1 }))
        .sort((a, b) => (meta.prefStats[String(b.code)]?.[sortKey] ?? 0) - (meta.prefStats[String(a.code)]?.[sortKey] ?? 0));
      for (const { p, code } of order) {
        const tr = el('tr');
        const td = el('td');
        const link = el('a', '', p);
        link.href = `#/data?cat=stations&pref=${code}`;
        td.append(link);
        tr.append(td);
        for (const [key] of STAT_COLUMNS) {
          tr.append(el('td', 'num', fmt(meta.prefStats[String(code)]?.[key] ?? 0)));
        }
        tbody.append(tr);
      }
      const totalRow = el('tr');
      totalRow.append(el('td', '', '全国計'));
      for (const [key] of STAT_COLUMNS) {
        const sum = PREFECTURES.reduce((acc, _p, i) => acc + (meta.prefStats[String(i + 1)]?.[key] ?? 0), 0);
        totalRow.append(el('td', 'num', fmt(sum)));
      }
      tbody.append(totalRow);
      table.append(thead, tbody);
      tableWrap.replaceChildren(table);
    };
    sortSelect.addEventListener('change', () => { sortKey = sortSelect.value; draw(); });
    draw();

    container.append(el('h2', '', '公式集計の内訳（集計のみ掲載）'));
    const dam = meta.aggregates.damKsj;
    container.append(
      el('p', '', `ダム（国土数値情報 W01、2014年4月1日時点）：全国${fmt(dam?.total)}件。竣工年は建設年度であり、劣化状態を示すものではありません。点検・維持管理の状況は管理者の公表情報で確認してください。`),
      aggregateTable('ダム 形式別', dam?.byType, '件'),
      aggregateTable('ダム 目的別（複数目的のダムは重複して数えています）', dam?.byPurpose, '件'),
      aggregateTable('ダム 竣工年代別', dam?.byDecade, '件'),
      damDecadeChart(dam?.byDecade),
    );
    const power = meta.aggregates.powerKsj;
    container.append(
      el('p', '', `発電施設（国土数値情報 P03、2013年度）：全国${fmt(power?.total)}件。個別施設の情報は掲載せず、種別集計のみ掲載しています。`),
      aggregateTable('発電施設 種別別', power?.byType, '件'),
    );
    container.append(el('p', 'meta',
      `港湾（C02、2014年度）全国${fmt(meta.aggregates.portKsj?.total)}件／漁港（C09、2006年度）全国${fmt(meta.aggregates.fishingPortKsj?.total)}件／道の駅（P35、2019年1月1日時点）全国${fmt(meta.aggregates.roadsideKsj?.total)}件は、上の都道府県別表に集計を掲載しています。`));
  }).catch(() => {
    container.replaceChildren(el('p', '', '統計の読み込みに失敗しました。時間をおいて再読み込みしてください。'));
  });
}


interface StatisticsData {
  source: string; license: string; retrievedAt: string; note: string;
  indicators: Array<{ code: string; name: string; unit: string; from: number; to: number }>;
  rows: Array<[number, number, number, number]>; total: number;
}
function renderStatistics(): void {
  const page = el('section', '');
  page.append(el('h1', '', '公式統計（時系列）'), notice(),
    el('p', '', '総務省統計局 統計ダッシュボードの公式指標から、道路（種別・舗装種別含む）・上下水道・インフラ財政に関する31指標を全国・都道府県別に掲載しています。値がない年・地域は掲載していません（0とは扱いません）。'));
  const container = el('div', '');
  container.append(el('p', '', '統計を読み込んでいます…'));
  page.append(container);
  root.replaceChildren(page);
  fetch('data/statistics.json').then(async (res) => {
    if (!res.ok) throw new Error('load failed');
    const data = (await res.json()) as StatisticsData;
    container.replaceChildren();
    const banner = el('div', 'source-banner');
    banner.append(
      el('p', '', `出典：${data.source}（https://dashboard.e-stat.go.jp/）`),
      el('p', '', `利用条件：${data.license}　取得日：2026年12月21日　収録：${fmt(data.total)}件`),
      el('p', '', data.note),
    );
    container.append(banner);
    const filters = el('div', 'filter-row');
    const indSelect = el('select', 'input');
    indSelect.setAttribute('aria-label', '指標を選択');
    data.indicators.forEach((ind, i) => {
      const opt = el('option', '', `${ind.name}（${ind.unit}、${ind.from}〜${ind.to}年）`);
      opt.value = String(i); indSelect.append(opt);
    });
    const regionSelect = el('select', 'input');
    regionSelect.setAttribute('aria-label', '地域を選択');
    const nat = el('option', '', '全国'); nat.value = '0'; regionSelect.append(nat);
    PREFECTURES.forEach((p, i) => {
      const opt = el('option', '', p); opt.value = String(i + 1); regionSelect.append(opt);
    });
    filters.append(indSelect, regionSelect);
    const summary = el('div', 'source-banner');
    const chartWrap = el('div', '');
    const tableWrap = el('div', 'table-wrap');
    const csvBtn = el('button', 'button secondary', '表示中の指標・地域をCSVで保存');
    csvBtn.type = 'button';
    container.append(filters, summary, chartWrap, tableWrap, csvBtn);
    const draw = () => {
      const idx = Number(indSelect.value); const region = Number(regionSelect.value);
      const ind = data.indicators[idx];
      const rows = data.rows.filter((r) => r[0] === idx && r[1] === region).sort((a, b) => b[2] - a[2]);
      const latest = rows[0];
      const prevYear = latest ? rows.find((r) => r[2] === latest[2] - 1) : undefined;
      const tenYearsAgo = latest ? rows.find((r) => r[2] === latest[2] - 10) : undefined;
      const nationalLatest = latest && region !== 0
        ? data.rows.find((r) => r[0] === idx && r[1] === 0 && r[2] === latest[2]) : undefined;
      const regionName = region === 0 ? '全国' : (PREFECTURES[region - 1] ?? '');
      summary.replaceChildren(el('p', '', latest
        ? `${regionName}・${ind?.name ?? ''}：最新 ${latest[2]}年 ${latest[3].toLocaleString('ja-JP')}${ind?.unit ?? ''}` +
          (prevYear ? `／前年比 ${prevYear[3] !== 0 ? ((latest[3] / prevYear[3] - 1) * 100).toFixed(1) : '算出不可'}%` : '／前年比 データなし') +
          (tenYearsAgo ? `／10年前（${tenYearsAgo[2]}年）比 ${tenYearsAgo[3] !== 0 ? ((latest[3] / tenYearsAgo[3] - 1) * 100).toFixed(1) : '算出不可'}%` : '／10年前比 データなし') +
          (nationalLatest && nationalLatest[3] !== 0 ? `／全国比 ${((latest[3] / nationalLatest[3]) * 100).toFixed(1)}%` : '')
        : `${regionName}・${ind?.name ?? ''}：データなし`));
      chartWrap.replaceChildren();
      if (rows.length) {
        chartWrap.append(el('h3', '', `推移グラフ（${regionName}・${ind?.name ?? ''}、単位：${ind?.unit ?? ''}）`));
        const maxValue = Math.max(1, ...rows.map((r) => r[3]));
        const chart = el('div', 'bar-chart');
        for (const r of [...rows].sort((a, b) => a[2] - b[2])) {
          const row = el('div', 'bar-row');
          const bar = el('div', 'bar');
          bar.style.width = `${Math.max(1, (r[3] / maxValue) * 100)}%`;
          row.append(el('span', 'bar-label', `${r[2]}年`), bar, el('span', 'bar-value', r[3].toLocaleString('ja-JP')));
          chart.append(row);
        }
        chartWrap.append(chart, el('p', 'meta', '棒の長さは表示中の期間の最大値を基準にしています。値がない年は表示していません（0ではありません）。'));
      }
      const table = el('table', 'data-table');
      const thead = el('thead'); const hrow = el('tr');
      hrow.append(el('th', '', '年'), el('th', 'num', `${ind?.name ?? ''}（${ind?.unit ?? ''}）`), el('th', 'num', '前年差'));
      thead.append(hrow);
      const tbody = el('tbody');
      rows.forEach((r, i) => {
        const prev = rows[i + 1];
        const diff = prev && prev[2] === r[2] - 1 ? r[3] - prev[3] : null;
        const tr = el('tr');
        tr.append(el('td', '', `${r[2]}年`), el('td', 'num', r[3].toLocaleString('ja-JP')),
          el('td', 'num', diff === null ? 'データなし' : diff.toLocaleString('ja-JP')));
        tbody.append(tr);
      });
      if (!rows.length) {
        const tr = el('tr'); const td = el('td', '', 'この地域・指標のデータはありません。');
        td.colSpan = 3; tr.append(td); tbody.append(tr);
      }
      table.append(thead, tbody);
      tableWrap.replaceChildren(table);
    };
    indSelect.addEventListener('change', draw);
    regionSelect.addEventListener('change', draw);
    csvBtn.addEventListener('click', () => {
      const idx = Number(indSelect.value); const region = Number(regionSelect.value);
      const ind = data.indicators[idx];
      const regionName = region === 0 ? '全国' : (PREFECTURES[region - 1] ?? '');
      const lines = [`# 出典：総務省統計局 統計ダッシュボード（PDL1.0）取得日2026-12-21`, `指標,地域,年,値,単位`];
      for (const r of data.rows.filter((x) => x[0] === idx && x[1] === region).sort((a, b) => a[2] - b[2])) {
        lines.push(`${ind?.name ?? ''},${regionName},${r[2]},${r[3]},${ind?.unit ?? ''}`);
      }
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `infrastructure-statistics-${regionName}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
    });
    draw();
  }).catch(() => {
    container.replaceChildren(el('p', '', '統計の読み込みに失敗しました。時間をおいて再読み込みしてください。'));
  });
}

function categorySearch(title: string, lead: string, items: CategoryInfo[], placeholder: string): void {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', lead));
  const search = el('input', 'input');
  search.placeholder = placeholder;
  search.setAttribute('aria-label', placeholder);
  const list = el('div', 'card-grid');
  const sources = sourceCards();
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const item of items.filter((i) => !q || i.name.includes(q) || i.summary.includes(q))) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '出典（公式ページ）を開く');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', item.name), el('p', '', item.summary),
        el('p', 'meta', `出典：${item.source}／${CONFIRMED}。個別施設・個別事業の最新状況は管理者の公表情報で確認してください。市民投稿は公式点検情報と区別します。`),
        link);
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する項目がありません。'));
    for (const card of Array.from(sources.children) as HTMLElement[]) {
      card.style.display = !q || (card.textContent ?? '').includes(q) ? '' : 'none';
    }
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list, sources);
  root.replaceChildren(page);
}

function renderProjects(): void {
  categorySearch('インフラ整備・更新事業検索', '更新計画の公表日と事業進捗は公式情報で確認してください。シミュレーション結果は前提条件と推計方法を表示します。', PROJECTS, '事業の種類で検索（例：橋梁）');
}

function renderTechnologies(): void {
  categorySearch('インフラ技術検索', '技術の効果や適用可否は専門技術者の判断を代替しません。', TECHNOLOGIES, '技術で検索（例：点検）');
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別インフラ情報'), notice(),
    el('p', '', '都道府県ごとの実データ件数です。カードからその都道府県の鉄道駅一覧へ進めます。詳しい比較は都道府県別統計ページで確認できます。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  list.append(el('p', '', 'データを読み込んでいます…'));
  page.append(search, list);
  root.replaceChildren(page);
  loadMeta().then((meta) => {
    const draw = () => {
      list.replaceChildren();
      const q = search.value.trim();
      PREFECTURES.forEach((pref, i) => {
        if (q && !pref.includes(q)) return;
        const s = meta.prefStats[String(i + 1)] ?? {};
        const card = el('article', 'card');
        const link = el('a', 'button secondary', 'この都道府県の施設を見る');
        link.href = `#/data?cat=stations&pref=${i + 1}`;
        card.append(el('h3', '', pref),
          el('p', '', `鉄道駅 ${fmt(s.stations ?? 0)}件／橋梁 ${fmt(s.bridges ?? 0)}件／ダム(OSM) ${fmt(s.dams ?? 0)}件`),
          el('p', '', `バス停留所 ${fmt(s.busStops ?? 0)}か所／市町村役場等 ${fmt(s.publicOffices ?? 0)}件／空港 ${fmt(s.airports ?? 0)}件`),
          link);
        list.append(card);
      });
      if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
    };
    search.addEventListener('input', draw);
    draw();
  }).catch(() => {
    list.replaceChildren(el('p', '', 'データの読み込みに失敗しました。'));
  });
}

function renderCompare(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域比較（都道府県）'), notice(),
    el('p', '', '最大3都道府県の施設数を並べて比較します。全国比は各項目の全国計に対する割合です。件数の多寡だけで整備水準や安全性は判断できません（面積・人口・地形・登録状況が異なります）。'));
  const container = el('div', '');
  container.append(el('p', '', 'データを読み込んでいます…'));
  page.append(container);
  root.replaceChildren(page);
  loadMeta().then((meta) => {
    container.replaceChildren();
    const banner = el('div', 'source-banner');
    banner.append(el('p', '', `出典：${KSJ}（CC BY 4.0／商用可データ）／ © OpenStreetMap contributors（ODbL）　取得日：2026年12月20日`));
    container.append(banner);
    const selected = [13, 27, 1];
    const filterRow = el('div', 'filter-row');
    const selects: HTMLSelectElement[] = [];
    selected.forEach((code, idx) => {
      const select = el('select', 'input');
      select.setAttribute('aria-label', `比較する都道府県${idx + 1}`);
      const none = el('option', '', '（選択しない）'); none.value = '0'; select.append(none);
      PREFECTURES.forEach((p, i) => {
        const opt = el('option', '', p); opt.value = String(i + 1); select.append(opt);
      });
      select.value = String(code);
      selects.push(select);
      filterRow.append(select);
    });
    const summary = el('div', 'source-banner');
    const tableWrap = el('div', 'table-wrap');
    const csvBtn = el('button', 'button secondary', '比較表をCSVで保存');
    csvBtn.type = 'button';
    container.append(filterRow, tableWrap, csvBtn);
    const totals = new Map<string, number>();
    for (const [key] of STAT_COLUMNS) {
      totals.set(key, PREFECTURES.reduce((acc, _p, i) => acc + (meta.prefStats[String(i + 1)]?.[key] ?? 0), 0));
    }
    const draw = () => {
      const codes = selects.map((sel) => Number(sel.value)).filter((c) => c > 0);
      const table = el('table', 'data-table');
      const thead = el('thead'); const hrow = el('tr');
      hrow.append(el('th', '', '項目'), el('th', 'num', '全国計'));
      for (const code of codes) hrow.append(el('th', 'num', PREFECTURES[code - 1] ?? '未確認'));
      thead.append(hrow);
      const tbody = el('tbody');
      for (const [key, label] of STAT_COLUMNS) {
        const tr = el('tr');
        const total = totals.get(key) ?? 0;
        tr.append(el('td', '', label), el('td', 'num', fmt(total)));
        const values = codes.map((code) => meta.prefStats[String(code)]?.[key] ?? 0);
        const maxValue = Math.max(...values, 0);
        values.forEach((value) => {
          const share = total ? ((value / total) * 100).toFixed(1) : '未確認';
          const cell = el('td', 'num', `${fmt(value)}件（全国比${share}%）`);
          if (codes.length > 1 && value === maxValue && value > 0) cell.classList.add('compare-max');
          tr.append(cell);
        });
        tbody.append(tr);
      }
      table.append(thead, tbody);
      tableWrap.replaceChildren(table);
    };
    selects.forEach((sel) => sel.addEventListener('change', draw));
    csvBtn.addEventListener('click', () => {
      const codes = selects.map((sel) => Number(sel.value)).filter((c) => c > 0);
      const lines = ['# 出典：国土交通省 国土数値情報（CC BY 4.0等）／OpenStreetMap contributors（ODbL）取得日2026-12-20',
        ['項目', '全国計', ...codes.map((c) => PREFECTURES[c - 1] ?? '')].join(',')];
      for (const [key, label] of STAT_COLUMNS) {
        lines.push([label, String(totals.get(key) ?? 0),
          ...codes.map((c) => String(meta.prefStats[String(c)]?.[key] ?? 0))].join(','));
      }
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'infrastructure-prefecture-compare.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    });
    draw();
  }).catch(() => {
    container.replaceChildren(el('p', '', 'データの読み込みに失敗しました。時間をおいて再読み込みしてください。'));
  });
}


const DISASTER_ITEMS: CategoryInfo[] = [
  { name: 'ハザードマップ（洪水・土砂災害・津波等）', summary: '重ねるハザードマップと、市区町村が公開する各種ハザードマップを検索できるわがまちハザードマップで、身のまわりの災害リスクや避難場所を確認できます。想定区域は条件により変わるため、最新の公式表示で確認してください。', source: '国土交通省・国土地理院「ハザードマップポータルサイト」', url: 'https://disaportal.gsi.go.jp/' },
  { name: '防災気象情報・キキクル（危険度分布）', summary: '土砂キキクルは大雨による土砂災害発生の危険度の高まりを地図上で示す情報です。警報・注意報や自治体の避難情報とあわせて確認してください。本サイトは警報を発令する機関ではありません。', source: '気象庁「土砂キキクル」', url: 'https://www.jma.go.jp/jma/kishou/know/bosai/doshakeikai.html' },
  { name: '災害時の交通・物流情報（通行止め・運休等）', summary: '道路の通行止め・交通規制、鉄道・航空の運行情報など、災害時に確認すべき交通・物流情報への公式リンク集です。個別施設の被災・復旧状況は管理者の公表情報が確定情報であり、未公表のものは未確認として扱います。', source: '国土交通省「防災ポータル 交通・物流情報」', url: 'https://www.mlit.go.jp/river/bousai/bousai-portal/helpful04/index.html' },
  { name: '道路防災情報', summary: '現在対応中の災害・防災情報や道路の規制状況、各地の通行止めの可能性に関するお知らせへの入口です。通行可否は現地の規制表示と道路管理者の最新情報に従ってください。', source: '国土交通省「道路防災情報」', url: 'https://www.mlit.go.jp/road/bosai/bosai.html' },
];

function renderDisaster(): void {
  const page = el('section', '');
  page.append(el('h1', '', '災害関連情報（公式情報への入口）'), notice(),
    el('p', '', '災害リスク・警報・通行規制は刻々と変わるため、本サイトでは取り込んで再表示せず、公式ページへの入口だけを掲載します（無断スクレイピングは行いません）。避難の判断は自治体の避難情報と気象庁等の最新公式情報に従ってください。'),
    el('p', 'meta', '確認日：2026年12月22日／確認状態：公式情報で確認。施設の被災・点検・復旧状況は管理者の公表情報と区別し、公表がないものは未確認です。市民投稿は公式点検情報の代替にしません。'));
  const search = el('input', 'input');
  search.placeholder = '災害情報で検索（例：洪水、通行止め）';
  search.setAttribute('aria-label', '災害関連情報を検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const item of DISASTER_ITEMS.filter((i) => !q || i.name.includes(q) || i.summary.includes(q))) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページを開く');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', item.name), el('p', '', item.summary),
        el('p', 'meta', `出典：${item.source}／確認日：2026年12月22日`), link);
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する項目がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list, sourceCards());
  root.replaceChildren(page);
}


const AGING_ROWS: Array<[string, string, number, number, number]> = [
  ['道路橋', '約73万橋（橋長2m以上）', 37, 54, 75],
  ['トンネル', '約1万2千本', 25, 35, 52],
  ['河川管理施設', '約2万8千施設', 22, 42, 65],
  ['水道管路', '総延長 約74万km', 9, 21, 41],
  ['下水道管渠', '総延長 約49万km', 7, 16, 34],
  ['港湾施設', '約6万2千施設', 27, 44, 68],
];
const INSPECTION_ITEMS: CategoryInfo[] = [
  { name: '道路橋・トンネル等の定期点検（5年に1回）', summary: '橋梁・トンネル等は知識と技能を有する者が5年に1回、近接目視を基本に点検し、健全性をⅠ健全／Ⅱ予防保全段階／Ⅲ早期措置段階／Ⅳ緊急措置段階の4段階で診断します。個別施設の判定区分は各道路管理者の公表情報で確認してください。', source: '国土交通省「法定点検に係る基準の体系」', url: 'https://www.mlit.go.jp/common/001260284.pdf' },
  { name: '下水道管路の点検（腐食のおそれが大きい箇所）', summary: '下水の貯留その他の原因により腐食するおそれが大きい排水施設は、5年に1回以上の適切な頻度で点検することが法令で定められています。点検の年月日・実施者・結果の記録も求められます。個別管路の状態は各下水道管理者の公表情報で確認してください。', source: '国土交通省「下水道管路メンテナンス年報」', url: 'https://www.mlit.go.jp/mizukokudo/sewerage/content/H30_IM_G.pdf' },
  { name: '社会資本の老朽化の現状と将来（建設後50年以上の割合）', summary: '国土交通省は建設後50年以上経過する施設の割合を分野別に公表しています。老朽化の状況は建設年度で一律に決まるのではなく、立地環境や維持管理の状況等によって異なるため、便宜的に建設後50年で整理したものと明示されています。', source: '国土交通省 インフラメンテナンス情報「社会資本の老朽化の現状と将来」', url: 'https://www.mlit.go.jp/sogoseisaku/maintenance/02research/02_01.html' },
];

function renderAging(): void {
  const page = el('section', '');
  page.append(el('h1', '', '老朽化・点検ガイド'), notice(),
    el('p', '', '建設後50年以上経過する社会資本の割合（国土交通省公表値）と、分野別の点検制度の入口です。建設年度だけで劣化状態や安全性は判断できません。実際の状態は定期点検結果と管理者の公表情報で確認してください。AI単独で修繕・更新の優先順位は確定しません。'),
    el('p', 'meta', '確認日：2026年12月23日／確認状態：公式情報で確認。2030年・2040年は将来推計であり、実測値ではありません。割合は建設年度不明の施設を除いて算出され、総数には建設年度不明の施設を含みます。'));
  const banner = el('div', 'source-banner');
  const agingLink = el('a', '', '国土交通省「社会資本の老朽化の現状と将来」を開く');
  agingLink.href = 'https://www.mlit.go.jp/sogoseisaku/maintenance/02research/02_01.html';
  agingLink.target = '_blank'; agingLink.rel = 'noopener noreferrer';
  banner.append(el('p', '', '出典：国土交通省 インフラメンテナンス情報「社会資本の老朽化の現状と将来」（資料：国土交通省）'), agingLink);
  page.append(banner, el('h2', '', '建設後50年以上経過する割合（2023年3月／2030年3月推計／2040年3月推計）'));
  const tableWrap = el('div', 'table-wrap');
  const table = el('table', 'data-table');
  const thead = el('thead'); const hrow = el('tr');
  hrow.append(el('th', '', '分野（総数の目安）'), el('th', 'num', '2023年3月'), el('th', 'num', '2030年3月（推計）'), el('th', 'num', '2040年3月（推計）'), el('th', '', '2040年推計の割合'));
  thead.append(hrow);
  const tbody = el('tbody');
  for (const [name, scale, y2023, y2030, y2040] of AGING_ROWS) {
    const tr = el('tr');
    const barCell = el('td', '');
    const bar = el('div', 'bar');
    bar.style.width = `${y2040}%`;
    barCell.append(bar);
    tr.append(el('td', '', `${name}［${scale}］`), el('td', 'num', `約${y2023}%`),
      el('td', 'num', `約${y2030}%`), el('td', 'num', `約${y2040}%`), barCell);
    tbody.append(tr);
  }
  table.append(thead, tbody);
  tableWrap.append(table);
  page.append(tableWrap,
    el('p', 'meta', '河川管理施設・港湾施設の対象範囲には注記があります（出典ページ参照）。この割合は建設年度による整理であり、点検で確認された劣化・健全性とは区別します。市民投稿は公式点検情報の代替にしません。'),
    el('h2', '', '分野別の点検制度（公式情報への入口）'));
  const search = el('input', 'input');
  search.placeholder = '点検制度で検索（例：橋梁、下水道）';
  search.setAttribute('aria-label', '点検制度を検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const item of INSPECTION_ITEMS.filter((i) => !q || i.name.includes(q) || i.summary.includes(q))) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '出典（公式ページ）を開く');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', item.name), el('p', '', item.summary),
        el('p', 'meta', `出典：${item.source}／確認日：2026年12月23日。個別施設の点検結果・修繕・更新情報は管理者の公表情報で確認してください。未公表のものは未確認です。`),
        link);
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する項目がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderBookmarks(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'ブックマーク・調査メモ'), notice(),
    el('p', '', 'ブックマークはこのブラウザ内にのみ保存されます。非公開の設備情報や個人情報は登録しないでください。'));
  const key = 'japan-infrastructure-intelligence:bookmarks';
  let items = loadBookmarks();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', 'ブックマークはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.title}／種類：${item.kind}／メモ：${item.note || '未入力'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '施設・事業の名称';
  const kind = el('select', 'input');
  for (const k of CATEGORIES) {
    const opt = el('option', '', k); opt.value = k; kind.append(opt);
  }
  const note = el('input', 'input'); note.placeholder = 'メモ・公式URL';
  const add = el('button', 'button', '保存する'); add.type = 'submit';
  form.append(title, kind, note, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ title: title.value.trim(), kind: kind.value, note: note.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  const csvBtn = el('button', 'button secondary', 'ブックマークをCSVで保存');
  csvBtn.type = 'button';
  csvBtn.addEventListener('click', () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const lines = ['# ブックマーク（このブラウザ内に保存された内容）', '名称,種類,メモ',
      ...items.map((x) => [x.title, x.kind, x.note].map(esc).join(','))];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'infrastructure-bookmarks.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  page.append(card, csvBtn, form);
  root.replaceChildren(page);
}

function renderAi(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'AIインフラ相談'), notice(),
    el('p', '', 'AI単独で施設の安全性や修繕・工事の優先順位を確定しません。回答には出典・公表日・対象地域を付け、推計と実測を区別します。'));
  const form = el('form', 'form');
  const input = el('input', 'input');
  input.required = true;
  input.placeholder = '相談を入力（例：自治体の橋梁更新計画を調べたい）';
  input.setAttribute('aria-label', 'インフラの相談');
  const button = el('button', 'button', '案内文を作成'); button.type = 'submit';
  const result = el('div', 'card');
  result.append(el('p', '', '相談を入力すると、確認項目の整理と、ブラウザ版AIへ貼り付けるための指示文を作成します。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    result.replaceChildren(
      el('h3', '', '確認項目の整理（AI参考・未確認）'),
      el('p', '', `相談内容：${q}`),
      el('p', '', '確認すること：対象地域、施設分類、管理者、建設年度（公開情報）、点検・修繕・更新計画の公表情報、出典と公表日、ライセンス。'),
      el('p', 'meta', '以下の指示文をブラウザ版AIに貼り付けると、情報整理の補助に使えます。施設の安全性を判定させないでください。'),
      el('p', '', `次のインフラ相談について、公開情報の確認項目と整理だけを行ってください。施設の安全性や劣化度を断定せず、出典・公表日・対象地域の確認が必要な点を明示してください。相談：${q}`),
    );
  });
  page.append(form, result);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '利用条件を確認できた公式・公開データのみを取り込んでいます。利用条件が「非商用（複製物の再配布を除く）」のデータは個別一覧を掲載せず、集計件数のみを掲載しています。未取得の分野はそのまま「未取得」と表示します。'));
  const tableWrap = el('div', 'table-wrap');
  const table = el('table', 'data-table');
  const thead = el('thead'); const hrow = el('tr');
  for (const h of ['データ', '出典', '利用条件', '対象期間・取得日', '掲載方法']) hrow.append(el('th', '', h));
  thead.append(hrow);
  const tbody = el('tbody');
  const rows: string[][] = [
    ...DATASETS.map((d) => [d.label, d.source, d.license, d.period, '一覧掲載（検索・絞り込み可）']),
    ['バス停留所', `${KSJ}「バス停留所（P11）」`, 'CC BY 4.0（出典表示）', '2022年度（概ね2022年8月時点）／2026年12月20日取得', '都道府県別件数のみ（全278,515か所）'],
    ['ダム公式集計', `${KSJ}「ダム（W01）」`, '非商用（再配布を除く）', '2014年4月1日時点／2026年12月20日取得', '集計のみ（形式・目的・竣工年代・都道府県別）'],
    ['港湾・漁港公式集計', `${KSJ}「港湾（C02）」「漁港（C09）」`, '非商用（再配布を除く）', '2014年度・2006年度／2026年12月20日取得', '都道府県別集計のみ'],
    ['道の駅公式集計', `${KSJ}「道の駅（P35）」`, '非商用（再配布を除く）', '2019年1月1日時点／2026年12月20日取得', '都道府県別集計のみ'],
    ['発電施設公式集計', `${KSJ}「発電施設（P03）」`, '非商用（再配布を除く）', '2013年度／2026年12月20日取得', '種別・都道府県別集計のみ（個別施設は未掲載）'],
    ['上下水道施設（公式）', `${KSJ}「上水道関連施設（P21）」「下水道関連施設（P22）」`, '非商用（再配布を除く）', '対象期間はデータごとに異なるため個別一覧は未掲載', '非商用条件のため個別一覧は掲載せず、浄水場・下水処理場はOpenStreetMap分を一覧掲載'],
    ['公式統計（時系列）31指標', '総務省統計局 統計ダッシュボード', '公共データ利用規約（第1.0版）（PDL1.0）', '指標ごとに1975〜2024年／2026年12月21日取得', '全国・都道府県別に時系列掲載（公式統計ページ）'],
    ['災害関連情報（公式リンク）', '国土交通省・国土地理院・気象庁の公式ページ', 'リンク掲載のみ（データ取り込みなし）', '2026年12月22日確認', '災害関連情報ページに公式入口を掲載。警報・通行規制の最新値は公式ページで確認'],
    ['老朽化・点検制度（公式公表値・リンク）', '国土交通省 インフラメンテナンス情報ほか', '公表値の引用とリンク掲載のみ（データ取り込みなし）', '2023年3月時点の割合と2030年・2040年推計／2026年12月23日確認', '老朽化・点検ページに分野別の割合と点検制度の入口を掲載。建設年度と劣化状態を区別して表示'],
    ['橋梁点検結果等', '国土交通省・自治体の公表情報', '公表元ごとに利用条件が異なるため一括取り込みは未実施', '公表元ごとに異なる', '個別データは未掲載（利用条件を確認できたものから段階実装）。点検制度の概要は整備・更新事業ページに公式出典付きで掲載'],
  ];
  for (const r of rows) {
    const tr = el('tr');
    for (const v of r) tr.append(el('td', '', v));
    tbody.append(tr);
  }
  table.append(thead, tbody);
  tableWrap.append(table);
  page.append(tableWrap, sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。'),
    el('p', '', '情報はPUBLIC／RESTRICTED／CONFIDENTIAL／PROHIBITEDで管理し、重要インフラの非公開情報・脆弱性情報は原則収集しません。'),
    el('p', '', '建設年度と劣化状態は区別して表示し、AI単独で施設の安全性を判定しません。確認できない項目は推測せず「未確認」「未取得」と表示します。'),
    el('p', '', '市民投稿は公式点検情報と区別し、緊急通報や正式な修繕依頼の代替にしません。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/data') || hash.startsWith('#/search')) renderData();
  else if (hash.startsWith('#/statistics')) renderStatistics();
  else if (hash.startsWith('#/stats')) renderStats();
  else if (hash.startsWith('#/projects')) renderProjects();
  else if (hash.startsWith('#/technologies')) renderTechnologies();
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/compare')) renderCompare();
  else if (hash.startsWith('#/disaster')) renderDisaster();
  else if (hash.startsWith('#/aging')) renderAging();
  else if (hash.startsWith('#/bookmarks')) renderBookmarks();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
