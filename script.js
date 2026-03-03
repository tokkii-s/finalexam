// ============================================
// 生物学クイズ - メインロジック
// ============================================

// --- 問題データ ---
const quizData = [
  { q: "生物が自分と同じ種類の新しい個体をつくることを何といいますか。", a: "生殖", w: ["進化", "適応", "代謝"] },
  { q: "親の体の一部が分かれて新しい個体ができる生殖を何といいますか。", a: "無性生殖", w: ["有性生殖", "栄養生殖", "体外受精"] },
  { q: "雌雄の親がかかわって新しい個体をつくる生殖を何といいますか。", a: "有性生殖", w: ["無性生殖", "出芽", "分裂"] },
  { q: "ミカヅキモやアメーバが行う、体が2つに分かれる無性生殖は何ですか。", a: "分裂", w: ["出芽", "栄養生殖", "胞子生殖"] },
  { q: "酵母やヒドラのように、親の体から芽が出るようにしてふえる生殖は何ですか。", a: "出芽", w: ["分裂", "栄養生殖", "接合"] },
  { q: "ジャガイモやヤマノイモのように、体の一部から新個体ができることを何といいますか。", a: "栄養生殖", w: ["出芽", "分裂", "胞子生殖"] },
  { q: "無性生殖で生まれた、親と全く同じ遺伝子を持つ個体を何といいますか。", a: "クローン", w: ["ハイブリッド", "変異体", "純系"] },
  { q: "有性生殖において、新しい個体をつくるための特別な細胞を何といいますか。", a: "生殖細胞", w: ["体細胞", "幹細胞", "神経細胞"] },
  { q: "動物の雄の生殖細胞を何といいますか。", a: "精子", w: ["卵", "精細胞", "花粉"] },
  { q: "動物の雌の生殖細胞を何といいますか。", a: "卵", w: ["精子", "卵細胞", "胚珠"] },
  { q: "精子の核と卵の核が合体することを何といいますか。", a: "受精", w: ["受粉", "分裂", "発生"] },
  { q: "受精によってできた新しい1つの細胞を何といいますか。", a: "受精卵", w: ["胚", "体細胞", "幹細胞"] },
  { q: "受精卵が細胞分裂を始めてから、自分で食物をとり始めるまでの状態は何ですか。", a: "胚", w: ["幼生", "受精卵", "成体"] },
  { q: "受精卵が胚を経て成体になるまでの過程を何といいますか。", a: "発生", w: ["成長", "進化", "分化"] },
  { q: "被子植物で、花粉が柱頭につくことを何といいますか。", a: "受粉", w: ["受精", "発芽", "開花"] },
  { q: "受粉後、花粉から胚珠に向かって伸びる管を何といいますか。", a: "花粉管", w: ["導管", "師管", "根毛"] },
  { q: "被子植物の雄の生殖細胞を何といいますか。", a: "精細胞", w: ["精子", "花粉", "卵細胞"] },
  { q: "被子植物の雌の生殖細胞を何といいますか。", a: "卵細胞", w: ["卵", "胚珠", "精細胞"] },
  { q: "被子植物において、受精が行われる場所はどこですか。", a: "胚珠", w: ["子房", "柱頭", "花粉管"] },
  { q: "受精後、胚珠は何になりますか。", a: "種子", w: ["果実", "胚", "花粉"] },
  { q: "受精後、子房は何になりますか。", a: "果実", w: ["種子", "花", "胚珠"] },
  { q: "植物の根の先端近くで、細胞分裂が盛んに行われている部分は何ですか。", a: "成長点", w: ["根冠", "維管束", "表皮"] },
  { q: "根の先端にあり、成長点を保護している部分を何といいますか。", a: "根冠", w: ["成長点", "根毛", "表皮"] },
  { q: "生物が成長するのは、細胞にどのような変化が起きるからですか。", a: "細胞分裂で数がふえ、その細胞が大きくなるから", w: ["細胞の数は変わらず大きさだけ変わるから", "新しい種類の細胞が外から加わるから", "古い細胞が変化して大きくなるだけだから"] },
  { q: "1つの細胞が2つに分かれることを何といいますか。", a: "細胞分裂", w: ["分裂", "減数分裂", "細胞増殖"] },
  { q: "生殖細胞以外の、体をつくる細胞を何といいますか。", a: "体細胞", w: ["幹細胞", "生殖細胞", "神経細胞"] },
  { q: "細胞分裂のときに見えるひも状のものを何といいますか。", a: "染色体", w: ["DNA", "遺伝子", "細胞質"] },
  { q: "染色体の数は生物の種類によって決まっていますか。", a: "決まっている", w: ["決まっていない", "環境によって変わる", "成長段階で増える"] },
  { q: "染色体の数が分裂前後で変わらない細胞分裂を何といいますか。", a: "体細胞分裂", w: ["減数分裂", "不等分裂", "対称分裂"] },
  { q: "体細胞分裂で、染色体が細胞の中央に並ぶのはいつですか。", a: "中期", w: ["前期", "後期", "終期"] },
  { q: "植物細胞の分裂で、中央にできる仕切りを何といいますか。", a: "細胞板", w: ["細胞壁", "細胞膜", "隔壁"] },
  { q: "動物細胞の分裂で、細胞質が分かれるときにできる変化は何ですか。", a: "くびれができる", w: ["細胞板ができる", "細胞壁が形成される", "核が消失する"] },
  { q: "生殖細胞ができるときに行われる、染色体の数が半分になる分裂は何ですか。", a: "減数分裂", w: ["体細胞分裂", "不等分裂", "有糸分裂"] },
  { q: "動物で減数分裂が行われる場所はどこですか。", a: "精巣や卵巣", w: ["骨髄", "肝臓", "すい臓"] },
  { q: "植物で減数分裂が行われる場所はどこですか。", a: "やくや胚珠", w: ["根の成長点", "葉の表皮", "茎の維管束"] },
  { q: "生物の持つ形や性質などの特徴を何といいますか。", a: "形質", w: ["遺伝子", "表現型", "体質"] },
  { q: "親の形質が子や孫に現れることを何といいますか。", a: "遺伝", w: ["進化", "適応", "変異"] },
  { q: "染色体に存在し、形質を表すもとになるものを何といいますか。", a: "遺伝子", w: ["DNA", "染色体", "形質"] },
  { q: "エンドウの「丸」と「しわ」のように、同時には現れない2つの形質の対は何ですか。", a: "対立形質", w: ["相同形質", "優性形質", "連鎖形質"] },
  { q: "代々同じ形質が現れる個体を何といいますか。", a: "純系", w: ["雑種", "クローン", "変異体"] },
  { q: "エンドウの実験で遺伝の規則性を発見した人物は誰ですか。", a: "メンデル", w: ["ダーウィン", "ワトソン", "モーガン"] },
  { q: "純系同士をかけ合わせたとき、子に現れる方の形質を何といいますか。", a: "顕性形質", w: ["潜性形質", "対立形質", "中間形質"] },
  { q: "純系同士をかけ合わせたとき、子に現れない方の形質を何といいますか。", a: "潜性形質", w: ["顕性形質", "対立形質", "中間形質"] },
  { q: "対になっている遺伝子が分かれて別々の生殖細胞に入る法則は何ですか。", a: "分離の法則", w: ["独立の法則", "遺伝の法則", "優性の法則"] },
  { q: "遺伝子の本体である物質（デオキシリボ核酸）を何といいますか。", a: "DNA", w: ["RNA", "タンパク質", "アミノ酸"] },
  { q: "DNAの構造を何といいますか。", a: "二重らせん構造", w: ["一重らせん構造", "シート構造", "環状構造"] },
  { q: "DNAに含まれる塩基は何種類ありますか。", a: "4種類", w: ["2種類", "3種類", "6種類"] },
  { q: "「丸」の純系の遺伝子の組み合わせをどう表しますか。", a: "AA", w: ["Aa", "aa", "AB"] },
  { q: "「しわ」の純系の遺伝子の組み合わせをどう表しますか。", a: "aa", w: ["AA", "Aa", "aA"] },
  { q: "AAとaaを親としてかけ合わせたとき、子の遺伝子の組み合わせは何ですか。", a: "Aa", w: ["AA", "aa", "AaまたはaA"] },
  { q: "遺伝子の組み合わせがAaである子の形質は何ですか。", a: "丸", w: ["しわ", "中間", "どちらも現れない"] },
  { q: "子のAaを自家受粉させてできる孫の遺伝子の組み合わせの比はどうなりますか。", a: "AA:Aa:aa=1:2:1", w: ["AA:Aa:aa=1:1:1", "AA:aa=1:1", "AA:Aa:aa=2:1:1"] },
  { q: "上記の孫において、形質（丸：しわ）の比はどうなりますか。", a: "3:1", w: ["1:1", "2:1", "1:3"] },
  { q: "丸・黄（AABB）としわ・緑（aabb）を親としたとき、子の形質は何ですか。", a: "すべて丸・黄", w: ["すべてしわ・緑", "丸・黄としわ・緑が半々", "すべて丸・緑"] },
  { q: "上記の子（AaBb）を自家受粉させてできる孫の表現型の比はどうなりますか。", a: "丸黄：丸緑：しわ黄：しわ緑 = 9:3:3:1", w: ["1:1:1:1", "3:1:3:1", "9:3:1:3"] },
  { q: "孫の中で、遺伝子の組み合わせがaaBBであるものの割合はどれだけですか。", a: "1/16", w: ["1/4", "1/8", "3/16"] },
  { q: "DNAの塩基の並び方や数は、生物の種ごとに決まっていますか。", a: "決まっている", w: ["決まっていない", "世代ごとに変わる", "環境で変化する"] },
  { q: "ヒトの体細胞の染色体は何本ですか。", a: "46本", w: ["23本", "48本", "44本"] },
  { q: "減数分裂直後の細胞の染色体数は、元の細胞の何倍ですか。", a: "0.5倍", w: ["2倍", "1倍", "0.25倍"] },
  { q: "受精卵の染色体数は、親の体細胞の数と比べてどうなっていますか。", a: "同じ", w: ["半分", "2倍", "4分の1"] },
  { q: "ソラマメの根の成長観察で、印の間隔が最も広がったのはどの部分ですか。", a: "先端近く", w: ["根の中央部", "根元に近い部分", "全体が均等に伸びる"] },
  { q: "植物細胞の分裂で、細胞板ができる時期はいつですか。", a: "終期", w: ["前期", "中期", "後期"] },
  { q: "体細胞分裂の間期に、染色体（DNA）に起こる変化は何ですか。", a: "複製（コピー）される", w: ["消失する", "半分に減る", "凝縮する"] },
  { q: "環境変化に強く、多様な子が生まれやすいのは無性・有性のどちらですか。", a: "有性生殖", w: ["無性生殖", "どちらも同じ", "栄養生殖"] },
  { q: "ヤマノイモの「むかご」は、無性生殖のうち何に分類されますか。", a: "栄養生殖", w: ["出芽", "分裂", "胞子生殖"] },
  { q: "発生において、細胞の塊から各器官が形成される前の段階を何といいますか。", a: "胚", w: ["幼生", "成体", "芽"] },
  { q: "花粉管の中を移動し、受精に関わる細胞は何ですか。", a: "精細胞", w: ["精子", "花粉", "卵細胞"] },
  { q: "種子の「丸」が顕性形質とされるのはなぜですか。", a: "純系同士の子に丸だけが現れるから", w: ["丸の方が数が多いから", "丸の方が大きいから", "しわより先に形成されるから"] },
  { q: "遺伝子の記号をAaと書くとき、aは何を伝える遺伝子ですか。", a: "潜性形質", w: ["顕性形質", "中間形質", "対立形質"] },
  { q: "メンデルがエンドウを選んだ利点は何ですか。", a: "対立形質がはっきりしている、自家受粉しやすい等", w: ["成長が最も速い植物だから", "花が美しく観察しやすいから", "世界中どこでも栽培できるから"] },
  { q: "DNAを構成する3つの物質は、塩基、リン酸ともう一つは何ですか。", a: "デオキシリボース", w: ["グルコース", "アミノ酸", "リボース"] },
  { q: "遺伝子の知識を応用して、新しい性質の作物を作ることを何といいますか。", a: "品種改良", w: ["遺伝子治療", "自然選択", "突然変異"] },
  { q: "減数分裂が行われないと、世代ごとに染色体数はどうなりますか。", a: "2倍ずつ増え続ける", w: ["変わらない", "半分になる", "不規則に変化する"] },
  { q: "生殖細胞ができるとき、対になっている遺伝子はどうなりますか。", a: "分かれて別の細胞に入る", w: ["一緒に同じ細胞に入る", "片方が消失する", "両方とも複製されて残る"] },
  { q: "細胞分裂後、できたばかりの細胞の大きさはどうなっていますか。", a: "元の細胞より小さい", w: ["元の細胞と同じ", "元の細胞より大きい", "大きさは一定しない"] },
  { q: "植物の受粉で、花粉管が伸びる目的は何ですか。", a: "精細胞を卵細胞まで運ぶため", w: ["栄養を送るため", "花を咲かせるため", "種子を形成するため"] },
  { q: "無性生殖の子が親と同じ形質を示すのはなぜですか。", a: "親の遺伝子をそのまま受け継ぐから", w: ["同じ環境で育つから", "親と同じ食物を食べるから", "体の大きさが同じだから"] },
  { q: "Aaの個体が作る生殖細胞の遺伝子の種類とその比はどうなりますか。", a: "A：a = 1:1", w: ["A：a = 3:1", "すべてAa", "A：a = 2:1"] },
  { q: "有性生殖で、子が親と異なる形質を持つことがあるのはなぜですか。", a: "両親の遺伝子を組み合わせて受け継ぐから", w: ["環境の影響を受けるから", "突然変異が必ず起こるから", "栄養状態が異なるから"] },
  { q: "DNAは細胞のどこに含まれていますか。", a: "核（染色体）", w: ["細胞質", "細胞膜", "リボソーム"] },
  { q: "精細胞と卵細胞の核が合体することを何といいますか。", a: "受精", w: ["受粉", "接合", "融合"] },
  { q: "被子植物の種子形成の順序は？（受粉、花粉管、受精、胚・種子）", a: "受粉→花粉管→受精→胚・種子", w: ["受精→受粉→花粉管→胚・種子", "花粉管→受粉→受精→胚・種子", "受粉→受精→花粉管→胚・種子"] },
  { q: "細胞分裂の観察で、細胞を染める溶液の名前を1つ挙げてください。", a: "酢酸オルセイン（または酢酸カーミン）", w: ["ヨウ素液", "BTB溶液", "フェノールフタレイン"] },
  { q: "細胞の観察で、塩酸であたためる理由は何ですか。", a: "細胞同士を離れやすくするため", w: ["細胞を染めるため", "DNAを分解するため", "細胞を殺すため"] },
  { q: "分離の法則が成り立つのはいつですか。", a: "減数分裂のとき", w: ["体細胞分裂のとき", "受精のとき", "発生のとき"] },
  { q: "潜性形質が表面に現れるのは、遺伝子がどのような組み合わせのときですか。", a: "潜性遺伝子が対になったとき（aaなど）", w: ["顕性遺伝子と対になったとき", "遺伝子が1つだけのとき", "どの組み合わせでも現れる"] },
  { q: "AAとAaをかけ合わせたとき、子の形質の比（丸：しわ）はどうなりますか。", a: "すべて丸（1:0）", w: ["3:1", "1:1", "2:1"] },
  { q: "Aaとaaをかけ合わせたとき、子の形質の比（丸：しわ）はどうなりますか。", a: "1:1", w: ["3:1", "すべて丸", "1:3"] },
  { q: "DNAの4塩基のうち、Aと対になるのはどれですか。", a: "T（チミン）", w: ["G（グアニン）", "C（シトシン）", "U（ウラシル）"] },
  { q: "DNAの4塩基のうち、Gと対になるのはどれですか。", a: "C（シトシン）", w: ["A（アデニン）", "T（チミン）", "U（ウラシル）"] },
  { q: "遺伝子技術の応用例として、医薬品の開発以外に何がありますか。", a: "植物の品種改良、病気の治療など", w: ["天気予報の精度向上", "新エネルギーの開発", "宇宙開発の推進"] },
  { q: "種子の中にある「胚」は、将来何になりますか。", a: "植物の体（根、茎、葉など）", w: ["果実", "花粉", "胚珠"] },
  { q: "丸（Aa）を自家受粉させ種子1200個を得たとき、しわの種子は何個と予想されますか。", a: "300個", w: ["400個", "200個", "600個"] },
  { q: "孫の代で丸：しわが3:1になるのは、どの法則によるものですか。", a: "分離の法則", w: ["独立の法則", "遺伝の法則", "メンデルの第二法則"] },
  { q: "染色体が凝縮してひも状に見えるようになるのはいつですか。", a: "前期", w: ["中期", "後期", "間期"] },
  { q: "細胞分裂直後、細胞の数が2倍になると、1個あたりの大きさはどうなりますか。", a: "小さくなる", w: ["大きくなる", "変わらない", "半分より小さくなる"] },
  { q: "細胞分裂において、染色体が複製される理由は何ですか。", a: "2つの細胞に同じ遺伝情報を伝えるため", w: ["細胞を大きくするため", "染色体の数を増やすため", "古い染色体を置き換えるため"] },
  { q: "ヒドラのように、親の体の一部が膨らんで子になる方法を何といいますか。", a: "出芽", w: ["分裂", "栄養生殖", "再生"] },
  { q: "生物の成長に必要な2つの過程は、細胞分裂と細胞の何ですか。", a: "肥大（大きくなること）", w: ["減少", "消滅", "分化のみ"] },
  { q: "形質を決め、親から子へ受け継がれる情報の単位を何といいますか。", a: "遺伝子", w: ["染色体", "DNA", "形質"] },
];

// --- 状態管理 ---
let currentQuestionIndex = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let shuffledQuestions = [];
let answered = false;

// --- DOM要素 ---
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const retryBtn = document.getElementById('retry-btn');
const questionText = document.getElementById('question-text');
const questionCounter = document.getElementById('question-counter');
const scoreDisplay = document.getElementById('score-display');
const progressBar = document.getElementById('progress-bar');
const questionNumberBadge = document.getElementById('question-number-badge');
const choicesContainer = document.getElementById('choices-container');
const feedbackArea = document.getElementById('feedback-area');
const feedbackCard = document.getElementById('feedback-card');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackText = document.getElementById('feedback-text');
const correctAnswerDisplay = document.getElementById('correct-answer-display');
const totalQuestionsInfo = document.getElementById('total-questions-info');

// --- パーティクル生成 ---
function createParticles() {
  const container = document.getElementById('particles');
  const colors = ['#6c5ce7', '#a29bfe', '#00cec9', '#81ecec', '#fd79a8'];
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(particle);
  }
}

// --- 配列シャッフル (Fisher-Yates) ---
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// --- 画面切り替え ---
function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

// --- クイズ開始 ---
function startQuiz() {
  shuffledQuestions = shuffle(quizData);
  currentQuestionIndex = 0;
  score = 0;
  correctCount = 0;
  wrongCount = 0;
  answered = false;
  showScreen(quizScreen);
  loadQuestion();
}

// --- 問題読み込み ---
function loadQuestion() {
  answered = false;
  const q = shuffledQuestions[currentQuestionIndex];
  const total = shuffledQuestions.length;

  // ヘッダー更新
  questionCounter.textContent = `${currentQuestionIndex + 1} / ${total}`;
  scoreDisplay.textContent = `スコア: ${score}`;
  progressBar.style.width = ((currentQuestionIndex) / total * 100) + '%';
  questionNumberBadge.textContent = `Q${currentQuestionIndex + 1}`;

  // 問題文
  questionText.textContent = q.q;

  // 選択肢を生成（正解 + 誤答3つ）
  const choices = shuffle([q.a, ...q.w]);

  choicesContainer.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];
  choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.classList.add('choice-btn');
    btn.innerHTML = `
      <span class="choice-label">${labels[i]}</span>
      <span class="choice-text">${choice}</span>
    `;
    btn.addEventListener('click', () => selectAnswer(btn, choice, q.a));
    choicesContainer.appendChild(btn);
  });

  // フィードバックを隠す
  feedbackArea.classList.add('hidden');

  // アニメーション
  document.getElementById('question-card').classList.add('pop-in');
  setTimeout(() => {
    document.getElementById('question-card').classList.remove('pop-in');
  }, 400);
}

// --- 回答選択 ---
function selectAnswer(selectedBtn, selectedAnswer, correctAnswer) {
  if (answered) return;
  answered = true;

  const isCorrect = selectedAnswer === correctAnswer;
  const allBtns = choicesContainer.querySelectorAll('.choice-btn');

  // 全ボタンを無効化
  allBtns.forEach(btn => {
    btn.classList.add('disabled');
    const text = btn.querySelector('.choice-text').textContent;
    if (text === correctAnswer && !isCorrect) {
      btn.classList.add('show-correct');
    }
  });

  if (isCorrect) {
    selectedBtn.classList.add('correct');
    score++;
    correctCount++;
    feedbackIcon.textContent = '✅';
    feedbackText.textContent = '正解！';
    feedbackCard.className = 'feedback-card glass-card is-correct';
    correctAnswerDisplay.textContent = '';
  } else {
    selectedBtn.classList.add('wrong');
    selectedBtn.classList.add('shake');
    score--;
    wrongCount++;
    feedbackIcon.textContent = '❌';
    feedbackText.textContent = '不正解…';
    feedbackCard.className = 'feedback-card glass-card is-wrong';
    correctAnswerDisplay.textContent = `正解: ${correctAnswer}`;
  }

  // スコア更新
  scoreDisplay.textContent = `スコア: ${score}`;

  // 次へボタンのテキスト
  const isLast = currentQuestionIndex >= shuffledQuestions.length - 1;
  nextBtn.querySelector('span').textContent = isLast ? '結果を見る' : '次の問題へ';

  // フィードバック表示
  feedbackArea.classList.remove('hidden');
}

// --- 次の問題 / 結果表示 ---
function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex >= shuffledQuestions.length) {
    showResults();
  } else {
    loadQuestion();
  }
}

// --- 結果表示 ---
function showResults() {
  const total = shuffledQuestions.length;
  const rate = Math.round((correctCount / total) * 100);

  document.getElementById('result-score-number').textContent = score;
  document.getElementById('correct-count').textContent = correctCount;
  document.getElementById('wrong-count').textContent = wrongCount;
  document.getElementById('correct-rate').textContent = rate + '%';

  // プログレスバーを100%に
  progressBar.style.width = '100%';

  // スコアに応じた色分け & アイコン
  const circle = document.getElementById('result-score-circle');
  const icon = document.getElementById('result-icon');
  const title = document.getElementById('result-title');
  circle.className = 'result-score-circle';

  if (rate >= 90) {
    circle.classList.add('excellent');
    icon.textContent = '🏆';
    title.textContent = '素晴らしい！';
  } else if (rate >= 70) {
    circle.classList.add('good');
    icon.textContent = '🎉';
    title.textContent = 'よくできました！';
  } else if (rate >= 50) {
    circle.classList.add('average');
    icon.textContent = '💪';
    title.textContent = 'もう少し！';
  } else {
    circle.classList.add('poor');
    icon.textContent = '📚';
    title.textContent = '復習しよう！';
  }

  showScreen(resultScreen);
}

// --- イベントリスナー ---
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
retryBtn.addEventListener('click', startQuiz);

// --- 初期化 ---
totalQuestionsInfo.textContent = `全${quizData.length}問`;
createParticles();
