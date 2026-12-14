const CONFIG = {
  name: "Anuoluwapo",
  startDate: "2025-10-07T00:00:00"
};

const pools = {
  love: [
    "I love you more than I knew a heart could.",
    "Loving you is the easiest and best thing I do.",
    "You are the first person on my mind and the last in my heart.",
    "My favorite place in the world is wherever you are.",
    "Every day with you feels like a gift I never want to stop opening.",
    "You make ordinary moments feel like magic.",
    "My heart chose you, and it would choose you again.",
    "There is a softness in my life because of you.",
    "I fall for you a little more with every sunrise.",
    "You are the love story I always hoped to live."
  ],
  care: [
    "I care about how you feel, not just how your day goes.",
    "Drink some water, eat something good, and be gentle with yourself.",
    "Your happiness matters to me more than you know.",
    "If you're tired, rest. You don't have to carry everything.",
    "I notice the little things that make you smile, and I treasure them.",
    "Your peace is something I will always protect.",
    "You deserve softness, and I want to be your soft place.",
    "I value you, and I'm always here to listen.",
    "Take care of your heart today, it's precious to me.",
    "Whatever you need, I'm ready to give.",
    "You never have to go through a hard day alone."
  ],
  reassure: [
    "You are enough, exactly as you are.",
    "I'm not going anywhere, and that will never change.",
    "When you doubt yourself, I'll believe in you louder.",
    "You are safe with me, always.",
    "Your flaws don't scare me, they're part of why I love you.",
    "We will get through anything, because we do it together.",
    "You don't have to be perfect for me to be proud of you.",
    "Even on hard days, my love for you stays steady.",
    "You are never too much and never not enough.",
    "I choose you today, tomorrow, and every day after.",
    "Whatever worries you, we will face it side by side.",
    "You are doing better than you think."
  ],
  growth: [
    "I love who we are becoming together.",
    "Every challenge we face makes us stronger.",
    "I'm excited to grow with you, one day at a time.",
    "We learn something new about each other every day, and I love it.",
    "Our love gets deeper as we grow, and I'm grateful for that.",
    "Together we are building something beautiful and lasting.",
    "I want to be better for you, and with you.",
    "Our future feels brighter because you're in it.",
    "Each season with you teaches me more about love.",
    "We are growing in the same direction, and that is a blessing.",
    "I'm proud of how far we've come and how much further we'll go.",
    "Let's keep dreaming big and building it together."
  ]
};

const frames = [
  {
    open: ["Good morning, my love. A new day begins, and you are already in my heart.", "Rise gently, my love. Today is yours, and so am I.", "Good morning, beautiful. I woke up grateful for you.", "Morning, my love. Let this day hold you softly.", "A new sunrise, and still my first thought is you.", "Good morning. May this day be kind to you."],
    close: ["Go and shine today. I'm cheering for you.", "Carry this love with you all day.", "Have a beautiful morning, my love.", "Smile, because you are deeply loved.", "Today is going to be good, because you're in it.", "I'm with you in every step today."]
  },
  {
    open: ["Good afternoon, my love. Just a little reminder of how much you mean to me.", "Hey beautiful. Pause for a moment, because I'm thinking of you.", "Good afternoon. Halfway through the day, and you're still my favorite thought.", "Take a breath, my love. You've been doing so well today.", "A midday note from my heart to yours.", "Good afternoon. I hope your day is treating you gently."],
    close: ["Finish the day strong, I'm proud of you.", "Rest a little if you need to. You've earned it.", "I'm thinking of you right now.", "Hold on to this until we talk again.", "You are loved, in every hour of the day.", "Keep going, my love. Evening is near."]
  },
  {
    open: ["Good evening, my love. The day is done, and you can rest now.", "Goodnight soon, beautiful. Let this be the last thing you read today.", "The stars are out, and you're still the brightest thing in my world.", "Come rest, my love. You did enough today.", "Good evening. Let every worry of today fade away.", "Night has come, and my heart is wrapped around you."],
    close: ["Sleep well, my love. I'll see you in my dreams.", "Goodnight. Rest deeply, and wake up smiling.", "Close your eyes knowing you are loved.", "Sweet dreams, my heart.", "Goodnight, my love. Tomorrow we grow again.", "Rest easy. I'm always yours."]
  }
];

const $ = id => document.getElementById(id);
const store = {
  get: () => JSON.parse(localStorage.getItem("saved") || "[]"),
  set: v => localStorage.setItem("saved", JSON.stringify(v))
};

const period = () => {
  const h = new Date().getHours();
  return h < 12 ? 0 : h < 18 ? 1 : 2;
};

const dayNumber = () => {
  const n = new Date();
  return Math.floor((n.getTime() - n.getTimezoneOffset() * 60000) / 86400000);
};

function buildMessage(day, p) {
  const two = arr => [arr[(day + 2 * p) % arr.length], arr[(day + 2 * p + 1) % arr.length]];
  const f = frames[p];
  return [
    f.open[day % f.open.length],
    ...two(pools.love), ...two(pools.care), ...two(pools.reassure), ...two(pools.growth),
    f.close[day % f.close.length]
  ].join("\n");
}

function greeting() {
  return `${["Good morning", "Good afternoon", "Good evening"][period()]}, ${CONFIG.name}`;
}

const current = buildMessage(dayNumber(), period());

function save() {
  const list = store.get();
  if (!list.includes(current)) {
    list.unshift(current);
    store.set(list);
    renderSaved();
  }
}

function renderSaved() {
  const list = store.get();
  $("saved").innerHTML = list.length
    ? list.map((m, i) => `<li><span>${m}</span><button data-i="${i}">Remove</button></li>`).join("")
    : '<li class="empty">Nothing saved yet.</li>';
}

$("saved").addEventListener("click", e => {
  const i = e.target.dataset.i;
  if (i === undefined) return;
  const list = store.get();
  list.splice(i, 1);
  store.set(list);
  renderSaved();
});

function tick() {
  const s = Math.max(0, Math.floor((Date.now() - new Date(CONFIG.startDate).getTime()) / 1000));
  $("d").textContent = Math.floor(s / 86400);
  $("h").textContent = Math.floor(s / 3600) % 24;
  $("m").textContent = Math.floor(s / 60) % 60;
  $("s").textContent = s % 60;
}

function garden() {
  const g = $("garden");
  const flowers = ["🌸", "🌷", "🌹", "🌺", "💮"];
  const rand = (a, b) => Math.random() * (b - a) + a;
  const add = (cls, char, style) => {
    const el = document.createElement("span");
    el.className = cls;
    el.textContent = char;
    Object.assign(el.style, style);
    g.appendChild(el);
    setTimeout(() => el.remove(), 9000);
  };
  for (let i = 0; i < 40; i++) {
    setTimeout(() => add("petal", flowers[i % flowers.length], {
      left: rand(0, 100) + "%", fontSize: rand(20, 38) + "px", animationDuration: rand(4, 8) + "s"
    }), i * 120);
  }
  for (let i = 0; i < 14; i++) {
    setTimeout(() => add("bloom", flowers[i % 3], {
      left: i * 7.5 + "%", fontSize: rand(36, 64) + "px"
    }), i * 150);
  }
  for (let i = 0; i < 20; i++) {
    setTimeout(() => add("heart", "💖", {
      left: rand(0, 100) + "%", fontSize: rand(18, 34) + "px",
      animationDuration: rand(4, 7) + "s", "--dx": rand(-60, 60) + "px"
    }), 800 + i * 180);
  }
}

$("saveBtn").onclick = save;
$("popSave").onclick = () => { save(); $("popSave").textContent = "Saved"; };
$("popClose").onclick = () => { $("popup").classList.add("hidden"); garden(); };

$("greeting").textContent = greeting();
$("popGreeting").textContent = greeting();
$("message").textContent = current;
$("popMessage").textContent = current;
renderSaved();
tick();
setInterval(tick, 1000);

garden();
setTimeout(() => $("popup").classList.remove("hidden"), 2500);
