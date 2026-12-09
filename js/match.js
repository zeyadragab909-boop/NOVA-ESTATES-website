
const QUESTIONS = [
  {
    key: "location",
    eyebrow: "STEP 1 OF 5",
    question: "Where do you want to live?",
    options: LOCATIONS.map(l => ({ value: l.id, label: l.name }))
  },
  {
    key: "type",
    eyebrow: "STEP 2 OF 5",
    question: "What type of property do you prefer?",
    options: [
      { value: "Villa", label: "Villa" },
      { value: "Apartment", label: "Apartment" },
      { value: "Penthouse", label: "Penthouse" },
      { value: "Mansion", label: "Mansion" }
    ]
  },
  {
    key: "priority",
    eyebrow: "STEP 3 OF 5",
    question: "What matters most to you?",
    options: [
      { value: "Privacy", label: "Privacy" },
      { value: "View", label: "View" },
      { value: "Space", label: "Space" },
      { value: "Location", label: "Location" },
      { value: "Lifestyle", label: "Lifestyle" }
    ]
  },
  {
    key: "bedrooms",
    eyebrow: "STEP 4 OF 5",
    question: "How many bedrooms?",
    options: [
      { value: "1-2", label: "1 – 2" },
      { value: "3", label: "3" },
      { value: "4", label: "4" },
      { value: "5+", label: "5+" }
    ]
  },
  {
    key: "budget",
    eyebrow: "STEP 5 OF 5",
    question: "What's your budget?",
    options: [
      { value: "0-500000", label: "Under $500K" },
      { value: "500000-1000000", label: "$500K – $1M" },
      { value: "1000000-2000000", label: "$1M – $2M" },
      { value: "2000000-999999999", label: "$2M+" }
    ]
  }
];

let current = 0;
const answers = {};

const progressEl = document.getElementById("matchProgress");
const quizEl = document.getElementById("matchQuiz");
const resultEl = document.getElementById("matchResult");

function renderProgress(){
  progressEl.innerHTML = QUESTIONS.map((q, i) => `
    <div class="match-progress-seg ${i < current ? 'done' : ''} ${i === current ? 'active' : ''}"></div>
  `).join("");
}

function renderQuiz(){
  quizEl.innerHTML = QUESTIONS.map((q, i) => `
    <div class="match-question ${i === current ? 'active' : ''}" data-step="${i}">
      <div class="eyebrow">${q.eyebrow}</div>
      <h2>${q.question}</h2>
      <div class="match-options">
        ${q.options.map(opt => `
          <button class="match-option ${answers[q.key] === opt.value ? 'selected' : ''}" data-key="${q.key}" data-value="${opt.value}">${opt.label}</button>
        `).join("")}
      </div>
      <div class="match-nav">
        <button class="match-back" ${i === 0 ? 'disabled' : ''} data-back>Back</button>
        <span class="label-sm">${i + 1} / ${QUESTIONS.length}</span>
      </div>
    </div>
  `).join("");

  quizEl.querySelectorAll(".match-option").forEach(btn => {
    btn.addEventListener("click", () => {
      answers[btn.dataset.key] = btn.dataset.value;
      const parent = btn.closest(".match-options");
      parent.querySelectorAll(".match-option").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      setTimeout(advance, 320);
    });
  });

  quizEl.querySelectorAll("[data-back]").forEach(btn => {
    btn.addEventListener("click", () => {
      if(current > 0){ current--; renderProgress(); renderQuiz(); }
    });
  });
}

function advance(){
  if(current < QUESTIONS.length - 1){
    current++;
    renderProgress();
    renderQuiz();
  } else {
    showResult();
  }
}

function scoreProperty(p, a){
  let score = 0;
  if(a.location && p.locationId === a.location) score += 30;
  if(a.type && p.type === a.type) score += 25;
  if(a.priority && p.priorities.includes(a.priority)) score += 20;

  if(a.bedrooms){
    const beds = p.bedrooms;
    if(a.bedrooms === "1-2" && beds <= 2) score += 15;
    else if(a.bedrooms === "3" && beds === 3) score += 15;
    else if(a.bedrooms === "4" && beds === 4) score += 15;
    else if(a.bedrooms === "5+" && beds >= 5) score += 15;
    else score += Math.max(0, 8 - Math.abs(beds - parseInt(a.bedrooms)) * 3);
  }

  if(a.budget){
    const [min, max] = a.budget.split("-").map(Number);
    if(p.price >= min && p.price <= max) score += 10;
    else {
      const mid = (min + max) / 2;
      const diff = Math.abs(p.price - mid) / mid;
      score += Math.max(0, 10 - diff * 10);
    }
  }
  return score;
}

function showResult(){
  quizEl.style.display = "none";
  progressEl.style.display = "none";

  const scored = PROPERTIES.map(p => ({ p, score: scoreProperty(p, answers) }))
    .sort((a,b) => b.score - a.score);
  const best = scored[0];
  const pct = Math.round(60 + (best.score / 100) * 38);
  const loc = locationById(best.p.locationId);

  const matchedTraits = [];
  if(answers.location === best.p.locationId) matchedTraits.push(loc.name);
  if(answers.type === best.p.type) matchedTraits.push(best.p.type.toLowerCase());
  if(answers.priority && best.p.priorities.includes(answers.priority)) matchedTraits.push(answers.priority.toLowerCase());

  const why = matchedTraits.length
    ? `This residence stood out for its ${matchedTraits.join(", ")} — closely aligned with what you told us matters most.`
    : `Based on your answers, this residence offers the closest overall balance of location, space and lifestyle.`;

  resultEl.innerHTML = `
    <div class="eyebrow" style="color:var(--accent);">YOUR PERFECT MATCH</div>
    <div class="match-score" id="scoreNumber">0%</div>
    <p class="match-score-label body">based on how you want to live</p>
    <div class="match-result-card">
      <div class="match-result-media"><img src="${best.p.image}" alt="${best.p.name}"></div>
      <div class="match-result-body">
        <h3 class="h-card">${best.p.name}</h3>
        <p class="body" style="margin-top:6px;">${loc.name}, ${loc.country}</p>
        <p class="serif" style="color:var(--accent); font-size:24px; margin-top:14px;">${formatPrice(best.p.price)}</p>
        <div class="match-result-why">
          <p class="body">${why}</p>
        </div>
        <a href="property.html?id=${best.p.id}" class="btn" style="margin-top:24px;">View Property</a>
      </div>
    </div>
    <div>
      <button class="btn-text match-restart" id="restartQuiz">Start over<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </div>
  `;
  resultEl.classList.add("active");

  // Animate score count-up
  const scoreEl = document.getElementById("scoreNumber");
  let count = 0;
  const step = Math.max(1, Math.round(pct / 40));
  const timer = setInterval(() => {
    count += step;
    if(count >= pct){ count = pct; clearInterval(timer); }
    scoreEl.textContent = count + "% MATCH";
  }, 24);

  document.getElementById("restartQuiz").addEventListener("click", () => {
    current = 0;
    Object.keys(answers).forEach(k => delete answers[k]);
    resultEl.classList.remove("active");
    resultEl.innerHTML = "";
    quizEl.style.display = "";
    progressEl.style.display = "";
    renderProgress();
    renderQuiz();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

renderProgress();
renderQuiz();
initShared("match");
