// 中華街のヤバい奴ら（中ヤバ）公式サイト風ページ
// 設定出典：ふわりキャラ図鑑（各キャラの詳細）をもとに要約して掲載。
// 差し替えは CHARACTERS の各項目を書き換えるだけ。
var CHARACTERS = [
  { name: "インホァ", reading: "", author: "サクラサク", img: "images/cut/inhoa.png",
    desc: "冷静で頭が回るが、一度手が出ると止まれない。戦闘狂。負けず嫌い。基本的に陽キャで甘え上手。褒められるのが好き。",
    profile: [["年齢", "20歳"], ["性別", "女"], ["身長", "153cm"], ["体重", "46kg"], ["嫌いなタイプ", "嘘をつく人"]],
    note: "ピンクベージュのボブに桜の髪飾り、琥珀色の瞳。体術が得意で毎朝太極拳をしている。甘い物が大好きで雷が嫌い。中国の奥地の実験施設で育った過去を持ち、脳のリミッターを外されているため力加減ができない。" },
  { name: "苏辰宇", reading: "スー・チェンユー", author: "残機", img: "images/cut/su.png",
    desc: "元気でおバカ、裏表のないド天然。カンフーが得意な戦闘狂で、とてつもなく大食い。肉まんが大好物。",
    profile: [["年齢", "21歳"], ["性別", "男"], ["身長", "175cm"], ["一人称", "我"], ["二人称", "你、呼び捨て"]],
    note: "天真爛漫で警戒心がなく、戦いは強い。柔軟な体を持ち、体を動かすとすぐお腹が減る。口調は片言で、たまに中国語が出る。李美霞とは幼馴染で犬猿の仲。" },
  { name: "塘坂蒿", reading: "ともさか こう（チンさん）", author: "さにむさん", img: "images/cut/chin.png",
    desc: "中華街で怪しげな骨董屋を営む胡散臭い男。あからさまに嘘の商品を売りつけようとしてくる守銭奴。",
    profile: [["年齢", "26歳"], ["性別", "男"], ["職業", "骨董屋"], ["口調", "「僕」「〜ですねぇ」"]],
    note: "基本は「チンさん」と呼ばれ、本名を知る人は少ない。実は生粋の日本人で、中国人のフリをして訛った日本語を話すこともある。願いが叶う壺や時間遡行ができる懐中時計などを売りつけようとしてくる。" },
  { name: "天子", reading: "てんし", author: "ヒカリ", img: "images/cut/tenshi.png",
    desc: "自由人で無邪気、高飛車。一番動きやすいという理由でチャイナドレスを着ている。",
    profile: [["年齢", "29歳"], ["性別", "男"], ["身長", "185cm"], ["一人称", "私"], ["性格", "自由人、無邪気、高飛車"]],
    note: "黒髪黒目の短髪で美人な顔立ち、しなやかな身体。日本人だが動きやすさからチャイナドレスを選んでおり、周りに何と言われても痛くも痒くもない。口調は落ち着いているがどこか挑発的。" },
  { name: "郭紫華", reading: "グオ・ズーホア", author: "ゆんゆん", img: "images/cut/shika.png",
    desc: "暗器使いの暗殺者。愛想良く接するが内心は損得で動く。暗殺も美しく遂行することにこだわる。",
    profile: [["年齢", "21歳"], ["性別", "女"], ["身長", "172cm"], ["武器", "鉄扇と暗器"], ["趣味", "武器、衣服、髪の手入れ"]],
    note: "目立つことを嫌い、指示を受けて動くことに慣れている。自分自身の美しさに強いこだわりがあり、生命の有無に関わらず美しいものが好き。1人の時は表情筋が仕事をしない。" },
  { name: "柳璃蛇", reading: "リュウ・リシャ", author: "是が非", img: "images/cut/risha.png",
    desc: "飄々として胡散臭く、掴みどころがない。怖いときほど余裕を装う小心者で、実は嘘や駆け引きが苦手。",
    profile: [["年齢", "22歳"], ["性別", "男"], ["身長", "178cm"], ["一人称", "僕"], ["武器", "鉄扇"], ["好き", "甘いもの、温かいお茶、日向ぼっこ"]],
    note: "淡い水色の超ロングヘアに琥珀色の蛇目、八重歯と蛇モチーフのピアス。思わせぶりで人をからかうのが好きだが、押しに弱く情に流されやすい。大きな音や争いが嫌い。" },
  { name: "流彼", reading: "東雲流彼（しののめ るか）", author: "おしまいだらけ！", img: "images/cut/ryuuhi.png",
    desc: "中国生まれの片付け屋。かわいこぶっているが、やることは豪快そのもの。",
    profile: [["年齢", "19歳"], ["性別", "女"], ["本名", "翠玉"], ["職業", "片付け屋"], ["一人称", "我（わたし）"], ["二人称", "オマエ"]],
    note: "ウォッカを塩をつまみにして飲み、横にスライドするドアを足で開け、LINEは未読無視する。見た目とのギャップが大きい人物。" },
  { name: "央亜蘭", reading: "アラン", author: "西陣織", img: "images/cut/aran.png",
    desc: "四神柱が一人、朱雀の代弁者。知能も武道もこなす寮長で、「亜蘭お姉ちゃん」と呼ばれたい。",
    profile: [["年齢", "18歳"], ["性別", "男"], ["役割", "朱雀の代弁者、寮長"]],
    note: "お姉さんと呼ばれるのに大きな喜びを感じる。時に厳しく時に優しく、神様だからと威張るのは苦手。掃除や洗濯をこなし、手作りのお菓子を振る舞うこともある。よく食べる子とよく笑う子が好き。" },
  { name: "麗華", reading: "リーホア", author: "おれうなぎ食いてえ", img: "images/cut/riihua.png",
    desc: "ふわふわした不思議ちゃん、時折毒舌。地球に最初に降り立った地が中国だった人外。",
    profile: [["年齢", "不明"], ["性別", "無性"], ["身長", "約160cm"], ["種族", "人外"]],
    note: "白髪赤目、横長の瞳孔に羊の耳と黒い羊角。いつも弱そうに見えるが倫理観や価値観は人間と異なり、やろうと思えば人類も滅ぼせるが面倒なのでやっていない。どれだけ煽られても怒らない。本名は別にあるらしい。" },
  { name: "李美霞", reading: "リー・メイシャ", author: "残機", img: "images/cut/meisha.png",
    desc: "クールで辛辣、口が悪い怪力女子。誰に対しても毒舌だが、悪意はない。多分。",
    profile: [["年齢", "21歳"], ["性別", "女"], ["身長", "152cm"], ["一人称", "ワタシ"], ["口調", "「〜アル」「〜ネ」"]],
    note: "中国人で体が柔らかく、力がとても強い。人との距離感がバグっており、人をからかうのが意外と好き。無表情がデフォルトだが、人を馬鹿にする時は口角が上がる。苏辰宇とは幼馴染で犬猿の仲だが、手を組むととても強い。" }
];

var SCREEN_NAMES = { top: "TOP", story: "STORY", character: "CHARACTER", gallery: "GALLERY", movie: "MOVIE" };
var currentChar = 0;
var transitioning = false;

function showScreen(id) {
  var screens = document.querySelectorAll(".screen");
  screens.forEach(function (s) { s.classList.remove("active"); });
  document.getElementById("screen-" + id).classList.add("active");
  window.scrollTo({ top: 0 });
}

// チャイナ風の扉演出つき画面遷移（戻る時も同じ扉演出）
function goTo(id) {
  if (transitioning) return;
  var current = document.querySelector(".screen.active");
  if (current && current.id === "screen-" + id) return;
  transitioning = true;
  var wipe = document.getElementById("wipe");
  document.getElementById("wipeSignText").textContent = SCREEN_NAMES[id] || "";
  wipe.classList.remove("hidden", "open");
  setTimeout(function () {
    showScreen(id);
    wipe.classList.add("open");
    setTimeout(function () {
      wipe.classList.add("hidden");
      wipe.classList.remove("open");
      transitioning = false;
    }, 850);
  }, 620);
}

document.querySelectorAll("[data-go]").forEach(function (btn) {
  btn.addEventListener("click", function () { goTo(btn.getAttribute("data-go")); });
});

// ===== キャラクター =====
var picker = document.getElementById("charPicker");
CHARACTERS.forEach(function (c, i) {
  var b = document.createElement("button");
  b.type = "button";
  b.className = "char-thumb" + (i === 0 ? " on" : "");
  b.setAttribute("aria-label", c.name);
  var img = document.createElement("img");
  img.src = c.img; img.alt = c.name;
  b.appendChild(img);
  b.addEventListener("click", function () { setChar(i); });
  picker.appendChild(b);
});

function setChar(i) {
  currentChar = (i + CHARACTERS.length) % CHARACTERS.length;
  var c = CHARACTERS[currentChar];
  var full = document.getElementById("charFull");
  full.src = c.img; full.alt = c.name;
  var nameEl = document.getElementById("charName");
  nameEl.innerHTML = "";
  var nameSpan = document.createElement("span");
  nameSpan.textContent = c.reading ? (c.name + "（" + c.reading + "）　") : (c.name + "　");
  var authorSpan = document.createElement("span");
  authorSpan.className = "char-author";
  authorSpan.textContent = "作者：" + c.author;
  nameEl.appendChild(nameSpan);
  nameEl.appendChild(authorSpan);
  document.getElementById("charDesc").textContent = c.desc;
  document.getElementById("charCount").textContent = (currentChar + 1) + " / " + CHARACTERS.length;
  var profileEl = document.getElementById("charProfile");
  profileEl.innerHTML = "";
  c.profile.forEach(function (pair) {
    var div = document.createElement("div");
    var dt = document.createElement("dt"); dt.textContent = pair[0];
    var dd = document.createElement("dd"); dd.textContent = pair[1];
    div.appendChild(dt); div.appendChild(dd);
    profileEl.appendChild(div);
  });
  document.getElementById("charNote").textContent = c.note;
  picker.querySelectorAll(".char-thumb").forEach(function (t, j) {
    t.classList.toggle("on", j === currentChar);
  });
}
document.getElementById("charPrev").addEventListener("click", function () { setChar(currentChar - 1); });
document.getElementById("charNext").addEventListener("click", function () { setChar(currentChar + 1); });
setChar(0);

// ===== ギャラリー =====
var grid = document.getElementById("galleryGrid");
function addGalleryItem(src, cap, wide, dark) {
  var f = document.createElement("figure");
  if (wide) f.className = "wide";
  if (dark) f.className += " dark";
  var img = document.createElement("img");
  img.src = src; img.alt = cap; img.loading = "lazy";
  var fc = document.createElement("figcaption");
  fc.textContent = cap;
  f.appendChild(img); f.appendChild(fc);
  f.addEventListener("click", function () { openLightbox(src, cap); });
  grid.appendChild(f);
}
addGalleryItem("images/key.jpg", "キービジュアル（集合）", true);
addGalleryItem("images/cut/logo.png", "タイトルロゴ", true, true);
CHARACTERS.forEach(function (c) { addGalleryItem(c.img, c.name + "（" + c.author + "）", false); });

var lightbox = document.getElementById("lightbox");
function openLightbox(src, cap) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxCap").textContent = cap;
  lightbox.classList.remove("hidden");
}
document.getElementById("lightboxClose").addEventListener("click", function () { lightbox.classList.add("hidden"); });
lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.classList.add("hidden"); });

// ===== ムービー（ティザースライド） =====
var slideImages = ["images/key.jpg"].concat(CHARACTERS.map(function (c) { return c.img; }));
var slideIndex = 0;
var slideEl = document.getElementById("movieSlide");
setInterval(function () {
  if (!document.getElementById("screen-movie").classList.contains("active")) return;
  slideIndex = (slideIndex + 1) % slideImages.length;
  slideEl.style.opacity = "0";
  setTimeout(function () { slideEl.src = slideImages[slideIndex]; slideEl.style.opacity = "1"; }, 620);
}, 3400);

// ===== 開幕演出 =====
window.addEventListener("load", function () {
  var opening = document.getElementById("opening");
  setTimeout(function () {
    opening.classList.add("open");
    setTimeout(function () { opening.style.display = "none"; }, 900);
  }, 1500);
  opening.addEventListener("click", function () {
    opening.classList.add("open");
    setTimeout(function () { opening.style.display = "none"; }, 900);
  });
});
