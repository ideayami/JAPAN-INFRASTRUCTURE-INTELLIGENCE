import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const CATEGORIES = ['道路','橋梁','トンネル','鉄道・交通施設','上水道','下水道','河川・治水','電力（公開情報）','通信（公開情報）','港湾','空港','公共施設','ごみ処理・清掃','防災施設'];
const PROJECTS = ['道路整備事業','橋梁更新事業','上下水道更新事業','河川改修事業','防災・減災事業','公共施設更新事業','通信インフラ整備事業','エネルギーインフラ整備事業','港湾・空港整備事業'];
const TECHNOLOGIES = ['橋梁点検技術','非破壊検査','遠隔点検','ドローン点検','AI画像解析','センサー技術','劣化診断技術','長寿命化技術','耐震補強技術','新しい建設材料'];

const SOURCES = [
  { name: '国土交通省', url: 'https://www.mlit.go.jp/', note: 'インフラ整備・維持管理の公式情報' },
  { name: '国土地理院', url: 'https://www.gsi.go.jp/', note: '地図・地理情報' },
  { name: 'data.go.jp', url: 'https://www.data.go.jp/', note: '政府オープンデータ' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '地域統計' },
];

interface Bookmark { title: string; kind: string; note: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN INFRASTRUCTURE INTELLIGENCE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/search">インフラ検索</a>
        <a href="#/projects">整備・更新事業</a>
        <a href="#/technologies">インフラ技術</a>
        <a href="#/regions">地域別</a>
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
    <p>開発・運用は完全無料です。出典・更新日時を表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '重要インフラの非公開設備情報・脆弱性情報は収集・公開しません。建設年度だけで劣化状態を判断せず、点検結果や管理者の公表情報と区別して表示します。');
}

function loadBookmarks(): Bookmark[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-infrastructure-intelligence:bookmarks') ?? '[]') as Bookmark[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全国の社会インフラを、可視化する'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['インフラ検索', '道路・橋梁・上下水道などの種別検索', '#/search'],
    ['整備・更新事業検索', '更新計画・整備事業の検索', '#/projects'],
    ['インフラ技術検索', '点検・補修・長寿命化技術', '#/technologies'],
    ['地域別インフラ情報', '47都道府県のインフラ情報', '#/regions'],
    ['ブックマーク', '施設・事業を保存（このブラウザ内）', '#/bookmarks'],
    ['AIインフラ相談', '老朽化・維持管理の分析補助', '#/ai'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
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
}

function categorySearch(title: string, lead: string, items: string[], placeholder: string): void {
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
    for (const item of items.filter((i) => !q || i.includes(q))) {
      const card = el('article', 'card');
      card.append(el('h3', '', item), el('p', '', '施設・点検・更新情報：未取得（公式ページで確認）'),
        el('p', 'meta', '出典・更新日時：未確認。市民投稿は公式点検情報と区別します。'));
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

function renderSearch(): void {
  categorySearch('全国インフラ検索', '公的データの自動取得は利用条件確認後に段階実装します。実際の劣化度を確認できない場合、老朽化リスクを確定的に表示しません。', CATEGORIES, 'インフラ種別で検索（例：橋梁）');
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
    el('p', '', '地域別の比較は公表統計に基づいて行い、算出方法と更新日を公開します。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      card.append(el('h3', '', pref), el('p', '', '道路・橋梁・上下水道・公共施設情報：未取得（公式ページで確認）'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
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
  page.append(card, form);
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
    el('p', '', '国土交通省、国土数値情報、国土地理院、自治体の公開情報などを優先して調査します。公開されていることと自由に再配布できることは同じではないため、利用規約とライセンスを確認します。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。'),
    el('p', '', '情報はPUBLIC／RESTRICTED／CONFIDENTIAL／PROHIBITEDで管理し、重要インフラの非公開情報は原則収集しません。'),
    el('p', '', '市民投稿は公式点検情報と区別し、緊急通報や正式な修繕依頼の代替にしません。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/search')) renderSearch();
  else if (hash.startsWith('#/projects')) renderProjects();
  else if (hash.startsWith('#/technologies')) renderTechnologies();
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/bookmarks')) renderBookmarks();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
