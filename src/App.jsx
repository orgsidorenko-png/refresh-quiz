import { useState, useEffect } from "react";

const DRIPS = {
  superSlimDetox: {
    name: "Супер Слим Детокс",
    desc: "Запускает липолиз, выводит лишнюю жидкость и восстанавливает метаболизм. Идеальный старт для похудения.",
    tags: ["weight", "detox", "metabolism"], emoji: "🔥",
  },
  superSlimAlfa: {
    name: "Супер Слим Альфа",
    desc: "Ускоряет жиросжигание с альфа-липоевой кислотой, снижает тягу к сладкому, заряжает энергией.",
    tags: ["weight", "energy", "metabolism"], emoji: "⚡",
  },
  superSlimElkar: {
    name: "Супер Слим Элькар",
    desc: "Карнитин-формула для переработки жировых клеток в энергию. Эффективна в сочетании с тренировками.",
    tags: ["weight", "sport", "energy"], emoji: "💪",
  },
  zheleznajaLediMini: {
    name: "Железная Леди mini",
    desc: "Мягкое восполнение дефицита железа. Подходит при лёгкой анемии и хронической усталости у женщин.",
    tags: ["iron", "fatigue", "women"], emoji: "🩸",
  },
  zheleznajaLediStandart: {
    name: "Железная Леди стандарт",
    desc: "Средняя доза железа для нормализации гемоглобина, устранения слабости и бледности кожи.",
    tags: ["iron", "fatigue", "women", "beauty"], emoji: "🩸",
  },
  zheleznajaLediMax: {
    name: "Железная Леди Maximum",
    desc: "Максимальная (500 мг) доза железа — для выраженной анемии, сильной слабости и восстановления.",
    tags: ["iron", "fatigue", "women", "recovery"], emoji: "🩸",
  },
  proteinZaryad: {
    name: "Протеиновый заряд",
    desc: "Аминокислотный коктейль для роста мышц, восстановления после тренировок и поддержания клеточного обмена.",
    tags: ["sport", "energy", "recovery"], emoji: "🥊",
  },
  kollagenovajaKapelnica: {
    name: "Коллагеновая капельница",
    desc: "Прямая доставка коллагена и витамина С — упругость кожи, здоровье суставов и сосудов.",
    tags: ["beauty", "skin", "joints"], emoji: "✨",
  },
  stopAppetit: {
    name: "Стоп-аппетит",
    desc: "Снижает чувство голода, нормализует углеводный обмен и уровень инсулина. Помогает контролировать порции.",
    tags: ["weight", "metabolism"], emoji: "🚫",
  },
  ochistheniePohudenie: {
    name: "Очищение и Похудение с фосфолипидами",
    desc: "Двойной удар: расщепляет жиры и очищает клетки от токсинов. Восстанавливает клеточные мембраны.",
    tags: ["weight", "detox", "liver"], emoji: "🌿",
  },
  detox5: {
    name: "5Detox",
    desc: "Супер-детокс в 5 этапов. После алкоголя, жирной пищи и интоксикаций — быстрое восстановление.",
    tags: ["detox", "hangover", "recovery"], emoji: "💧",
  },
  detox3: {
    name: "3Detox",
    desc: "Многоуровневая детоксикация — стабилизирует нервную систему, снимает интоксикацию, восстанавливает клетки.",
    tags: ["detox", "stress", "recovery"], emoji: "🫧",
  },
  mozhnoZaRul: {
    name: "Можно за руль",
    desc: "Экстренная детокс-капельница: быстро выводит продукты распада алкоголя, возвращает ясность и трезвость.",
    tags: ["detox", "hangover"], emoji: "🚗",
  },
  zolushka: {
    name: "Золушка",
    desc: "Капельница красоты с глутатионом и витамином С — осветляет кожу, выравнивает тон, убирает тусклость.",
    tags: ["beauty", "skin", "antioxidant"], emoji: "👸",
  },
  babyFace: {
    name: "Бейби Фейс",
    desc: "Омолаживающая инфузия с антиоксидантами. Разглаживает морщины, возвращает сияние и молодость коже.",
    tags: ["beauty", "skin", "antiage"], emoji: "🌸",
  },
  atfEnergy: {
    name: "Энергетическая АТФ",
    desc: "Прямая подпитка клеток аденозинтрифосфатом (АТФ) — источником жизненной энергии. Снимает хроническую усталость.",
    tags: ["energy", "fatigue", "stress"], emoji: "⚡",
  },
  zdorovyeSosudy: {
    name: "Здоровые сосуды",
    desc: "Стабилизирует артериальное давление, улучшает мозговое кровообращение и снимает сосудистые спазмы.",
    tags: ["vessels", "pressure", "brain"], emoji: "❤️",
  },
  antigrippin: {
    name: "Антигриппин",
    desc: "Тройной удар по гриппу и ОРВИ: снимает симптомы, сбивает температуру, восстанавливает иммунную защиту.",
    tags: ["immunity", "cold", "recovery"], emoji: "🤧",
  },
  koktejlMajjersa: {
    name: "Коктейль Майерса",
    desc: "Классика IV-терапии — витаминно-минеральный коктейль для иммунитета, энергии, стресса и красоты кожи.",
    tags: ["immunity", "energy", "beauty", "stress"], emoji: "🍹",
  },
  immunitet100: {
    name: "Иммунитет 100%",
    desc: "Мощный иммунный бустер с высокой дозой витамина С, цинком и антиоксидантами. Для тех, кто часто болеет.",
    tags: ["immunity", "cold", "antioxidant"], emoji: "🛡️",
  },
  beforeAfterSport: {
    name: "Before After Sport",
    desc: "До или после интенсивной тренировки — восполняет потери электролитов, ускоряет восстановление мышц.",
    tags: ["sport", "recovery", "energy"], emoji: "🏃",
  },
  ironMan: {
    name: "Iron Man",
    desc: "Мужская капельница для силы и выносливости: железо, аминокислоты и витамины для максимальной работоспособности.",
    tags: ["iron", "sport", "energy", "men"], emoji: "🦾",
  },
  brainMax: {
    name: "Брейн Макс",
    desc: "Капельница для мозга: улучшает концентрацию, память и когнитивные функции. Снимает «туман» в голове.",
    tags: ["brain", "stress", "energy"], emoji: "🧠",
  },
};

const QUESTIONS = [
  {
    id: "goal",
    text: "Какова ваша главная цель?",
    subtitle: "Выберите то, что наиболее актуально прямо сейчас",
    type: "single",
    options: [
      { value: "weight", label: "Похудение", icon: "⚖️" },
      { value: "beauty", label: "Красота и кожа", icon: "✨" },
      { value: "energy", label: "Энергия и тонус", icon: "⚡" },
      { value: "immunity", label: "Иммунитет", icon: "🛡️" },
      { value: "detox", label: "Детокс и очищение", icon: "🌿" },
      { value: "sport", label: "Спорт и восстановление", icon: "🏋️" },
    ],
  },
  {
    id: "symptoms",
    text: "Что беспокоит вас прямо сейчас?",
    subtitle: "Можно выбрать несколько вариантов",
    type: "multi",
    options: [
      { value: "fatigue", label: "Усталость и слабость", icon: "😴" },
      { value: "stress", label: "Стресс и тревога", icon: "😰" },
      { value: "skin", label: "Тусклая кожа / морщины", icon: "🪞" },
      { value: "cold", label: "Простуда / грипп", icon: "🤧" },
      { value: "hangover", label: "Интоксикация / похмелье", icon: "🍷" },
      { value: "pressure", label: "Давление / сосуды", icon: "❤️" },
      { value: "iron", label: "Анемия / дефицит железа", icon: "🩸" },
      { value: "brain", label: "Снижение концентрации", icon: "🧠" },
    ],
  },
  {
    id: "gender",
    text: "Ваш пол?",
    subtitle: "Некоторые капельницы разработаны специально",
    type: "single",
    options: [
      { value: "women", label: "Женский", icon: "👩" },
      { value: "men", label: "Мужской", icon: "👨" },
      { value: "any", label: "Не важно", icon: "🤷" },
    ],
  },
  {
    id: "activity",
    text: "Насколько вы физически активны?",
    subtitle: "Это поможет точнее подобрать состав",
    type: "single",
    options: [
      { value: "low", label: "Малоподвижный образ жизни", icon: "🛋️" },
      { value: "moderate", label: "Умеренная активность", icon: "🚶" },
      { value: "high", label: "Активные тренировки", icon: "🏃" },
      { value: "athlete", label: "Профессиональный спорт", icon: "🥇" },
    ],
  },
  {
    id: "antiage",
    text: "Интересует ли вас антивозрастной эффект?",
    subtitle: "",
    type: "single",
    options: [
      { value: "yes_primary", label: "Да, это приоритет", icon: "🕐" },
      { value: "yes_secondary", label: "Да, как дополнение", icon: "👍" },
      { value: "no", label: "Нет, не приоритет", icon: "➡️" },
    ],
  },
];

function computeRecommendations(answers) {
  const scores = {};
  Object.keys(DRIPS).forEach((k) => (scores[k] = 0));
  const { goal, symptoms = [], gender, activity, antiage } = answers;

  Object.entries(DRIPS).forEach(([key, drip]) => {
    if (goal && drip.tags.includes(goal)) scores[key] += 3;
    symptoms.forEach((s) => { if (drip.tags.includes(s)) scores[key] += 2; });
    if (gender === "women" && drip.tags.includes("women")) scores[key] += 2;
    if (gender === "men" && drip.tags.includes("men")) scores[key] += 2;
    if ((activity === "high" || activity === "athlete") && drip.tags.includes("sport")) scores[key] += 2;
    if ((antiage === "yes_primary" || antiage === "yes_secondary") && drip.tags.includes("antiage")) scores[key] += 2;
  });

  if (symptoms.includes("hangover")) { scores["mozhnoZaRul"] += 3; scores["detox5"] += 2; scores["detox3"] += 1; }
  if (symptoms.includes("cold")) { scores["antigrippin"] += 4; scores["immunitet100"] += 3; }
  if (symptoms.includes("iron")) {
    if (gender === "women") { scores["zheleznajaLediStandart"] += 4; scores["zheleznajaLediMini"] += 2; scores["zheleznajaLediMax"] += 1; }
    else { scores["ironMan"] += 4; }
  }
  if (symptoms.includes("brain")) { scores["brainMax"] += 4; scores["zdorovyeSosudy"] += 2; }
  if (symptoms.includes("pressure")) { scores["zdorovyeSosudy"] += 4; scores["brainMax"] += 1; }
  if (goal === "weight") {
    scores["stopAppetit"] += 2; scores["superSlimDetox"] += 2;
    if (activity === "high" || activity === "athlete") scores["superSlimElkar"] += 3;
    else scores["superSlimAlfa"] += 2;
  }
  if (goal === "detox") { scores["detox5"] += 3; scores["detox3"] += 2; scores["ochistheniePohudenie"] += 2; }
  if (goal === "sport" || activity === "athlete") { scores["beforeAfterSport"] += 3; scores["ironMan"] += 2; scores["proteinZaryad"] += 2; }
  if (antiage === "yes_primary") { scores["babyFace"] += 3; scores["zolushka"] += 2; scores["kollagenovajaKapelnica"] += 2; }
  if (goal === "beauty" || symptoms.includes("skin")) { scores["zolushka"] += 3; scores["babyFace"] += 2; scores["kollagenovajaKapelnica"] += 2; scores["koktejlMajjersa"] += 1; }
  if (symptoms.includes("fatigue") || symptoms.includes("stress")) { scores["atfEnergy"] += 3; scores["koktejlMajjersa"] += 2; scores["brainMax"] += 1; }
  if (goal === "immunity") { scores["immunitet100"] += 3; scores["koktejlMajjersa"] += 2; scores["antigrippin"] += 1; }

  return Object.entries(scores)
    .filter(([, s]) => s > 0)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([key]) => ({ key, ...DRIPS[key] }));
}

export default function App() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState({});
  const [currentMulti, setCurrentMulti] = useState([]);
  const [animating, setAnimating] = useState(false);
  const [results, setResults] = useState(null);
  const [revealed, setRevealed] = useState(0);

  const q = QUESTIONS[step];
  const progress = step >= 0 ? ((step + 1) / QUESTIONS.length) * 100 : 0;

  useEffect(() => {
    if (results) {
      setRevealed(0);
      const timer = setInterval(() => {
        setRevealed((r) => {
          if (r >= results.length) { clearInterval(timer); return r; }
          return r + 1;
        });
      }, 200);
      return () => clearInterval(timer);
    }
  }, [results]);

  const goNext = (newAnswers) => {
    setAnimating(true);
    setTimeout(() => {
      const nextStep = step + 1;
      if (nextStep >= QUESTIONS.length) {
        setResults(computeRecommendations(newAnswers));
      }
      setStep(nextStep);
      setCurrentMulti([]);
      setAnimating(false);
    }, 280);
  };

  const handleSingle = (value) => {
    const newAnswers = { ...answers, [q.id]: value };
    setAnswers(newAnswers);
    goNext(newAnswers);
  };

  const handleMultiToggle = (value) => {
    setCurrentMulti((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleMultiConfirm = () => {
    if (currentMulti.length === 0) return;
    const newAnswers = { ...answers, [q.id]: currentMulti };
    setAnswers(newAnswers);
    goNext(newAnswers);
  };

  const restart = () => {
    setStep(-1);
    setAnswers({});
    setCurrentMulti([]);
    setResults(null);
    setRevealed(0);
    setAnimating(false);
  };

  return (
    <div style={s.root}>
      <div style={s.container}>

        {/* ── INTRO ── */}
        {step === -1 && (
          <div style={s.card}>
            <div style={s.logoRow}>
              <span style={s.logoText}>REFRESH</span>
              <span style={s.logoDot}>●</span>
            </div>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <span style={{ fontSize: 64 }}>💊</span>
            </div>
            <h1 style={s.introTitle}>Подбор<br />капельницы</h1>
            <p style={s.introSub}>
              Ответьте на 5 коротких вопросов — и мы порекомендуем капельницы, которые подходят именно вам.
            </p>
            <p style={s.disclaimer}>
              ⚕️ Рекомендации носят ознакомительный характер. Окончательный выбор — за врачом клиники.
            </p>
            <button style={s.primaryBtn} onClick={() => setStep(0)}>
              Начать тест →
            </button>
          </div>
        )}

        {/* ── QUESTION ── */}
        {step >= 0 && step < QUESTIONS.length && (
          <div style={{
            ...s.card,
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(14px)" : "translateY(0)",
            transition: "opacity 0.28s ease, transform 0.28s ease",
          }}>
            <div style={s.progressWrap}>
              <div style={s.progressTrack}>
                <div style={{ ...s.progressFill, width: `${progress}%` }} />
              </div>
              <span style={s.progressLabel}>{step + 1} / {QUESTIONS.length}</span>
            </div>

            <h2 style={s.qText}>{q.text}</h2>
            {q.subtitle ? <p style={s.qSub}>{q.subtitle}</p> : null}

            <div style={s.optGrid}>
              {q.options.map((opt) => {
                const sel = q.type === "multi" && currentMulti.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    style={{ ...s.optBtn, ...(sel ? s.optBtnSel : {}) }}
                    onClick={() => q.type === "single" ? handleSingle(opt.value) : handleMultiToggle(opt.value)}
                  >
                    <span style={{ fontSize: 28, lineHeight: 1 }}>{opt.icon}</span>
                    <span style={s.optLabel}>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {q.type === "multi" && (
              <button
                style={{ ...s.primaryBtn, marginTop: 16, opacity: currentMulti.length > 0 ? 1 : 0.4 }}
                disabled={currentMulti.length === 0}
                onClick={handleMultiConfirm}
              >
                Продолжить ({currentMulti.length}) →
              </button>
            )}
          </div>
        )}

        {/* ── RESULTS ── */}
        {step >= QUESTIONS.length && results && (
          <div style={s.card}>
            <div style={s.logoRow}>
              <span style={s.logoText}>REFRESH</span>
              <span style={s.logoDot}>●</span>
            </div>
            <h2 style={s.resultsTitle}>Ваши капельницы</h2>
            <p style={s.resultsSub}>На основе ваших ответов мы подобрали {results.length} процедуры</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
              {results.map((drip, i) => (
                <div
                  key={drip.key}
                  style={{
                    ...s.dripCard,
                    opacity: i < revealed ? 1 : 0,
                    transform: i < revealed ? "translateY(0)" : "translateY(16px)",
                    transition: `opacity 0.4s ease ${i * 0.08}s, transform 0.4s ease ${i * 0.08}s`,
                  }}
                >
                  <div style={s.dripHeader}>
                    <span style={{ fontSize: 32, flexShrink: 0 }}>{drip.emoji}</span>
                    <div>
                      <div style={s.dripRank}>#{i + 1}</div>
                      <div style={s.dripName}>{drip.name}</div>
                    </div>
                  </div>
                  <p style={s.dripDesc}>{drip.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid #eef0f5", paddingTop: 20 }}>
              <p style={{ fontSize: 14, color: "#555", fontFamily: "sans-serif", textAlign: "center", marginBottom: 14 }}>
                Хотите узнать подробнее или записаться?
              </p>
              <a
                href="https://refresh.doctor"
                target="_blank"
                rel="noreferrer"
                style={{ ...s.primaryBtn, textDecoration: "none" }}
              >
                Перейти на сайт клиники →
              </a>
              <button style={s.secondaryBtn} onClick={restart}>
                Пройти заново
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

const s = {
  root: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "16px",
  },
  container: { width: "100%", maxWidth: 480 },
  card: {
    background: "white",
    borderRadius: 24,
    padding: "28px 24px",
    boxShadow: "0 4px 32px rgba(0,0,0,0.09)",
    marginTop: 8,
  },
  logoRow: { display: "flex", alignItems: "center", gap: 6, marginBottom: 24 },
  logoText: { fontSize: 13, fontFamily: "sans-serif", fontWeight: 700, letterSpacing: 4, color: "#1a1a2e" },
  logoDot: { color: "#2f7fbf", fontSize: 10 },
  introTitle: { fontSize: 36, fontWeight: 700, color: "#1a1a2e", lineHeight: 1.15, margin: "0 0 14px 0", letterSpacing: -0.5 },
  introSub: { fontSize: 15, color: "#555", lineHeight: 1.6, margin: "0 0 16px 0", fontFamily: "sans-serif" },
  disclaimer: {
    fontSize: 12, color: "#888", lineHeight: 1.5, margin: "0 0 24px 0", fontFamily: "sans-serif",
    background: "#f7f9fc", padding: "10px 14px", borderRadius: 10, borderLeft: "3px solid #2f7fbf",
  },
  primaryBtn: {
    display: "block", width: "100%",
    background: "linear-gradient(135deg, #1a3a5c 0%, #2f7fbf 100%)",
    color: "white", border: "none", borderRadius: 14, padding: "16px",
    fontSize: 16, fontFamily: "sans-serif", fontWeight: 600, letterSpacing: 0.3,
    cursor: "pointer", textAlign: "center", boxShadow: "0 4px 16px rgba(47,127,191,0.3)",
  },
  secondaryBtn: {
    display: "block", width: "100%", background: "transparent",
    color: "#555", border: "1.5px solid #ddd", borderRadius: 14,
    padding: "14px", fontSize: 15, fontFamily: "sans-serif", cursor: "pointer", marginTop: 10,
  },
  progressWrap: { display: "flex", alignItems: "center", gap: 12, marginBottom: 24 },
  progressTrack: { flex: 1, height: 5, background: "#eef0f5", borderRadius: 10, overflow: "hidden" },
  progressFill: { height: "100%", background: "linear-gradient(90deg, #1a3a5c, #2f7fbf)", borderRadius: 10, transition: "width 0.4s ease" },
  progressLabel: { fontSize: 12, color: "#999", fontFamily: "sans-serif", minWidth: 36, textAlign: "right" },
  qText: { fontSize: 22, fontWeight: 700, color: "#1a1a2e", lineHeight: 1.25, margin: "0 0 6px 0", letterSpacing: -0.3 },
  qSub: { fontSize: 13, color: "#888", fontFamily: "sans-serif", margin: "0 0 20px 0" },
  optGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  optBtn: {
    background: "#f7f9fc", border: "1.5px solid #e8ecf4", borderRadius: 14,
    padding: "14px 10px", cursor: "pointer", display: "flex", flexDirection: "column",
    alignItems: "center", gap: 8, minHeight: 80, justifyContent: "center",
    transition: "all 0.15s ease",
  },
  optBtnSel: { background: "#e8f2fc", border: "1.5px solid #2f7fbf", boxShadow: "0 2px 12px rgba(47,127,191,0.18)" },
  optLabel: { fontSize: 13, color: "#2a2a3e", fontFamily: "sans-serif", fontWeight: 500, textAlign: "center", lineHeight: 1.3 },
  resultsTitle: { fontSize: 28, fontWeight: 700, color: "#1a1a2e", margin: "0 0 6px 0", letterSpacing: -0.3 },
  resultsSub: { fontSize: 14, color: "#888", fontFamily: "sans-serif", margin: "0 0 20px 0" },
  dripCard: { background: "#f7f9fc", borderRadius: 16, padding: "16px", border: "1px solid #e8ecf4" },
  dripHeader: { display: "flex", alignItems: "center", gap: 12, marginBottom: 8 },
  dripRank: { fontSize: 11, color: "#2f7fbf", fontFamily: "sans-serif", fontWeight: 700, letterSpacing: 1, marginBottom: 2 },
  dripName: { fontSize: 16, fontWeight: 700, color: "#1a1a2e", lineHeight: 1.2 },
  dripDesc: { fontSize: 13, color: "#555", lineHeight: 1.55, margin: 0, fontFamily: "sans-serif" },
};
