// ─── KOLKATA QUESTION BANK ────────────────────────────────────────────────────
const ALL_QUESTIONS = [
  { cat:'history', icon:'🏛️', site:'Victoria Memorial', diff:'easy',
    q:'When was the Victoria Memorial built?',
    opts:['1880–1900','1906–1921','1930–1945','1947–1960'], ans:1,
    fact:'The Victoria Memorial was built between 1906 and 1921 by Lord Curzon in memory of Queen Victoria. It is made of Makrana white marble — the same marble used in the Taj Mahal.' },
  { cat:'history', icon:'🌉', site:'Howrah Bridge', diff:'easy',
    q:'Howrah Bridge was renamed after which Indian icon?',
    opts:['Mahatma Gandhi','Rabindranath Tagore','Netaji Subhas Chandra Bose','Swami Vivekananda'], ans:1,
    fact:'The Howrah Bridge was renamed Rabindra Setu in 1965 in honour of Nobel laureate Rabindranath Tagore, though most Kolkatans still lovingly call it "Howrah Bridge."' },
  { cat:'history', icon:'🛕', site:'Kalighat Temple', diff:'medium',
    q:"Kolkata's name is believed to be derived from which word connected to Kalighat?",
    opts:['Kali-ghat','Kalikata','Kali-kshetra','Kali-kuthi'], ans:2,
    fact:'The name "Kolkata" (formerly Calcutta) is believed to derive from "Kalikata" — a reference to Kalighat, the sacred temple of Goddess Kali on the banks of the Adi Ganga.' },
  { cat:'history', icon:'✍️', site:'Jorasanko Thakurbari', diff:'easy',
    q:'Which Nobel Laureate was born at Jorasanko Thakurbari?',
    opts:['C.V. Raman','Amartya Sen','Rabindranath Tagore','Mother Teresa'], ans:2,
    fact:"Rabindranath Tagore was born at Jorasanko Thakurbari on 7 May 1861. He became Asia's first Nobel laureate in Literature in 1913 for his collection Gitanjali." },
  { cat:'history', icon:'⛩️', site:'Dakshineswar Temple', diff:'medium',
    q:'Who built the Dakshineswar Kali Temple in 1855?',
    opts:['Rabindranath Tagore','Raja Ram Mohan Roy','Rani Rashmoni','Netaji Bose'], ans:2,
    fact:"Rani Rashmoni, a remarkable philanthropist and devotee, built the Dakshineswar Kali Temple in 1855. She was a widow who defied social norms to become one of Kolkata's most celebrated figures." },
  { cat:'history', icon:'🚃', site:'Kolkata Trams', diff:'easy',
    q:'When did electric trams first run in Kolkata?',
    opts:['1885','1902','1920','1947'], ans:1,
    fact:'Electric trams began running in Kolkata in 1902. Horse-drawn trams existed since 1873. Kolkata is now the only city in India still operating trams, making them a living piece of heritage.' },
  { cat:'history', icon:'☕', site:'Indian Coffee House', diff:'medium',
    q:'Which legendary filmmaker was a regular at the Indian Coffee House on College Street?',
    opts:['Raj Kapoor','Guru Dutt','Satyajit Ray','Mehboob Khan'], ans:2,
    fact:"Satyajit Ray, director of the Pather Panchali trilogy and India's most celebrated filmmaker, was among the many luminaries who frequented the Indian Coffee House to discuss art, cinema, and revolution." },
  { cat:'history', icon:'🏰', site:'Marble Palace', diff:'hard',
    q:'When was the Marble Palace built, and by whom?',
    opts:['1780, by Job Charnock','1835, by Raja Rajendra Mullick','1870, by the British East India Company','1900, by a Marwari merchant'], ans:1,
    fact:"The Marble Palace was built in 1835 by the wealthy zamindar Raja Rajendra Mullick. Remarkably, his descendants — the Mullick family — still live in this neoclassical mansion today." },
  { cat:'culture', icon:'🎨', site:'Kumartuli', diff:'easy',
    q:'Kumartuli is famous for making idols of which goddess primarily?',
    opts:['Goddess Lakshmi','Goddess Saraswati','Goddess Durga','Goddess Kali'], ans:2,
    fact:"Kumartuli's master potters (kumars) are most famous for crafting Goddess Durga and her family from Ganges clay each year before Durga Puja — a craft tradition over 400 years old." },
  { cat:'culture', icon:'☕', site:'Indian Coffee House', diff:'medium',
    q:'Which Manna Dey song immortalised the Indian Coffee House in Bengali popular culture?',
    opts:['"Amaar Shonar Bangla"','"Coffee Houser Sei Adda"','"Ekla Cholo Re"','"Amar Prano Bandhu"'], ans:1,
    fact:'"Coffee Houser Sei Adda" (The Adda at Coffee House) by Manna Dey remains one of the most beloved Bengali songs, evoking nostalgia for college days and intellectual conversations over cheap cups of coffee.' },
  { cat:'culture', icon:'🚃', site:'Kolkata Trams', diff:'medium',
    q:'Which Kolkata tram depot houses a Tram Museum?',
    opts:['Esplanade Depot','Gariahat Depot','Nonapukur Depot','Tollygunge Depot'], ans:2,
    fact:"The Nonapukur Tram Depot in Kolkata houses the Tram Museum, preserving the history of one of Asia's oldest tram networks." },
  { cat:'culture', icon:'📚', site:'College Street', diff:'easy',
    q:'College Street is nicknamed "Boi Para" which means:',
    opts:['Book Quarter','Study Lane','Knowledge Road','Paper Street'], ans:0,
    fact:'"Boi Para" means "Book Quarter" in Bengali. College Street is one of the largest concentrations of bookshops in the world.' },
  { cat:'architecture', icon:'🏛️', site:'Victoria Memorial', diff:'medium',
    q:'What architectural style is the Victoria Memorial built in?',
    opts:['Pure British Gothic','Indo-Saracenic','Italian Renaissance with Mughal elements','Dravidian style'], ans:2,
    fact:'Victoria Memorial combines Italian Renaissance architecture (domes, columns) with Mughal elements (chhatris, decorative work). Architect William Emerson created a unique hybrid style.' },
  { cat:'architecture', icon:'🌉', site:'Howrah Bridge', diff:'hard',
    q:'What is unique about how Howrah Bridge was constructed?',
    opts:['Built using ancient Roman arch technique','Constructed without any nuts or bolts — only rivets','First bridge to use pre-stressed concrete','Built by Indian engineers without British help'], ans:1,
    fact:'The Howrah Bridge is remarkable because it was assembled entirely using rivets — 26,500 tonnes of high-tensile steel without a single nut or bolt.' },
  { cat:'architecture', icon:'⛩️', site:'Dakshineswar Temple', diff:'medium',
    q:'The Dakshineswar Kali Temple is built in which traditional Bengali architectural style?',
    opts:['Nagara','Dravidian','Navaratna (Nine-Jewelled)','Rekha Deul'], ans:2,
    fact:'Dakshineswar is built in the Navaratna style — featuring nine ornamental towers arranged on three tiers. This is a classical Bengali temple style.' },
  { cat:'architecture', icon:'⛪', site:"St. Paul's Cathedral", diff:'medium',
    q:"St. Paul's Cathedral is famous for having which architectural distinction in Asia?",
    opts:['Tallest church spire','Largest stained glass windows','Oldest Gothic church','Widest nave'], ans:1,
    fact:"St. Paul's Cathedral houses the largest stained glass windows in Asia, including a stunning Flemish Renaissance window." },
  { cat:'history', icon:'✍️', site:'Jorasanko', diff:'hard',
    q:'The Bengal Renaissance movement of the 19th century was centred in Kolkata. Which of these was NOT part of it?',
    opts:['Raja Ram Mohan Roy','Ishwar Chandra Vidyasagar','Bankim Chandra Chattopadhyay','Aurobindo Ghose in Pondicherry'], ans:3,
    fact:'Aurobindo Ghose spent his later life in Pondicherry. The Bengal Renaissance — led by Ram Mohan Roy, Vidyasagar, Tagore, and Bankim — transformed Kolkata into the intellectual capital of India.' },
  { cat:'culture', icon:'✍️', site:'Jorasanko', diff:'easy',
    q:'Rabindranath Tagore wrote the national anthems of which two countries?',
    opts:['India only','India and Bangladesh','India and Sri Lanka','Bangladesh and Myanmar'], ans:1,
    fact:'Tagore composed "Jana Gana Mana" (India\'s national anthem) and "Amar Shonar Bangla" (Bangladesh\'s national anthem) — making him the only person to author national anthems of two nations.' },
];

// ─── STATE ────────────────────────────────────────────────────────────────────
let questions = [];
let current = 0;
let score = 0;
let answered = false;
let selectedCat = 'all';
let selectedDiff = 'all';
let timerInterval = null;
let timeLeft = 20;
let bestStreak = 0;
let currentStreak = 0;
let wrongCount = 0;
let totalTime = 0;
let questionStartTime = 0;

// ─── SCREEN SWITCHING ─────────────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.quiz-screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ─── CATEGORY & DIFFICULTY FILTERS ───────────────────────────────────────────
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedCat = btn.dataset.cat;
  });
});

document.querySelectorAll('.diff-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedDiff = btn.dataset.diff;
  });
});

// ─── START QUIZ ───────────────────────────────────────────────────────────────
document.getElementById('startQuizBtn').addEventListener('click', startQuiz);

function startQuiz() {
  let pool = ALL_QUESTIONS;
  if (selectedCat !== 'all') pool = pool.filter(q => q.cat === selectedCat);
  if (selectedDiff !== 'all') pool = pool.filter(q => q.diff === selectedDiff);
  if (pool.length === 0) pool = ALL_QUESTIONS;

  questions = shuffle([...pool]).slice(0, Math.min(15, pool.length));
  current = 0; score = 0; wrongCount = 0; bestStreak = 0; currentStreak = 0; totalTime = 0;

  showScreen('quizScreen');
  document.getElementById('finalTotal').textContent = questions.length;
  renderQuestion();
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ─── TIMER ────────────────────────────────────────────────────────────────────
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 20;
  questionStartTime = Date.now();
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      autoAnswer();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = document.getElementById('quizTimer');
  el.textContent = `⏱ ${timeLeft}s`;
  el.classList.toggle('danger', timeLeft <= 5);
}

function autoAnswer() {
  if (answered) return;
  answered = true;
  const q = questions[current];
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.ans) btn.classList.add('correct');
  });
  currentStreak = 0;
  wrongCount++;
  totalTime += 20;
  showFeedback(false, q.fact);
}

// ─── RENDER QUESTION ──────────────────────────────────────────────────────────
function renderQuestion() {
  answered = false;
  const q = questions[current];
  document.getElementById('questionCounter').textContent = `Question ${current + 1}/${questions.length}`;
  document.getElementById('quizScore').textContent = `Score: ${score}`;
  document.getElementById('progressFill').style.width = `${(current / questions.length) * 100}%`;
  document.getElementById('qCatBadge').textContent = q.cat.charAt(0).toUpperCase() + q.cat.slice(1);
  document.getElementById('qSiteIcon').textContent = q.icon;
  document.getElementById('quizQuestion').textContent = q.q;
  document.getElementById('quizFeedback').style.display = 'none';
  document.getElementById('nextBtn').style.display = 'none';

  const letters = ['A','B','C','D'];
  document.getElementById('quizOptions').innerHTML = q.opts.map((opt, i) => `
    <button class="option-btn" data-idx="${i}">
      <span class="option-letter">${letters[i]}</span>${opt}
    </button>
  `).join('');

  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => answer(parseInt(btn.dataset.idx)));
  });

  startTimer();
}

// ─── ANSWER ───────────────────────────────────────────────────────────────────
function answer(idx) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);
  const elapsed = Math.round((Date.now() - questionStartTime) / 1000);
  totalTime += elapsed;

  const q = questions[current];
  const correct = idx === q.ans;

  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.ans) btn.classList.add('correct');
    else if (i === idx) btn.classList.add('wrong');
  });

  if (correct) {
    score++;
    currentStreak++;
    if (currentStreak > bestStreak) bestStreak = currentStreak;
  } else {
    currentStreak = 0;
    wrongCount++;
  }
  document.getElementById('quizScore').textContent = `Score: ${score}`;
  showFeedback(correct, q.fact);
}

function showFeedback(correct, fact) {
  const fb = document.getElementById('quizFeedback');
  fb.style.display = 'block';
  fb.className = `quiz-feedback ${correct ? 'correct' : 'wrong'}`;
  fb.innerHTML = `<strong>${correct ? '✅ Correct!' : '❌ Wrong!'}</strong><br><em>${fact}</em>`;
  document.getElementById('nextBtn').style.display = 'inline-flex';
}

// ─── NEXT ─────────────────────────────────────────────────────────────────────
document.getElementById('nextBtn').addEventListener('click', () => {
  current++;
  if (current >= questions.length) showResults();
  else renderQuestion();
});

// ─── RESULTS ──────────────────────────────────────────────────────────────────
function showResults() {
  clearInterval(timerInterval);
  showScreen('resultScreen');
  document.getElementById('progressFill').style.width = '100%';

  const pct = Math.round((score / questions.length) * 100);
  document.getElementById('finalScore').textContent = score;
  document.getElementById('finalTotal').textContent = questions.length;
  document.getElementById('rsCorrect').textContent = score;
  document.getElementById('rsWrong').textContent = wrongCount;
  document.getElementById('rsTime').textContent = questions.length ? Math.round(totalTime / questions.length) + 's' : '0s';
  document.getElementById('rsStreak').textContent = bestStreak;

  let title, sub, trophy;
  if (pct === 100) { title = 'Perfect Score!'; sub = 'আপনি একজন প্রকৃত কলকাতা বিশেষজ্ঞ! True Kolkata Master!'; trophy = '🏆'; }
  else if (pct >= 70) { title = 'Excellent!'; sub = "You know Kolkata's heritage well!"; trophy = '🌟'; }
  else if (pct >= 50) { title = 'Good Effort!'; sub = 'The City of Joy has more to reveal...'; trophy = '🏛️'; }
  else { title = 'Keep Exploring!'; sub = "Kolkata's heritage is vast and deep."; trophy = '📚'; }

  document.getElementById('resultTrophy').textContent = trophy;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultSub').textContent = sub;
}

document.getElementById('playAgainBtn').addEventListener('click', () => {
  clearInterval(timerInterval);
  showScreen('introScreen');
});
