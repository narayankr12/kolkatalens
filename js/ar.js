const AR_SITES = {
  hampi:    { name:'Hampi Ruins',    icon:'🏯', loc:'Karnataka · Vijayanagara Empire',    tags:['14th–16th Century CE','UNESCO Site','Vijayanagara Empire'],   bg:'linear-gradient(135deg,#0a0704,#2d1a08,#1a0d04)' },
  taj:      { name:'Taj Mahal',      icon:'🕌', loc:'Agra, UP · Mughal Architecture',      tags:['Built 1632 CE','Shah Jahan','UNESCO Site'],                    bg:'linear-gradient(135deg,#060d14,#0d1f2d,#0a1520)' },
  ajanta:   { name:'Ajanta Caves',   icon:'🪨', loc:'Maharashtra · Buddhist Heritage',     tags:['2nd Century BCE','30 Rock-cut Caves','UNESCO Site'],           bg:'linear-gradient(135deg,#0a0a04,#1a1200,#0f0f04)' },
  varanasi: { name:'Varanasi Ghats', icon:'🪔', loc:'UP · Living Heritage',                tags:['3000+ Years Old','88 Ghats','Sacred to 3 Religions'],         bg:'linear-gradient(135deg,#0f0704,#2a1208,#150804)' },
  konark:   { name:'Konark Temple',  icon:'☀️', loc:'Odisha · Kalinga Architecture',       tags:['13th Century CE','24 Stone Wheels','UNESCO Site'],            bg:'linear-gradient(135deg,#0f0a02,#1f1400,#140e02)' },
  mysore:   { name:'Mysore Palace',  icon:'👑', loc:'Karnataka · Wodeyar Dynasty',         tags:['Built 1912','145 Rooms','6M Visitors/Year'],                  bg:'linear-gradient(135deg,#060f06,#0d1f0d,#080f08)' },
};

const AR_STORIES = {
  hampi: {
    history: "You are standing in the ruins of Vijayanagara — once one of the world's largest cities with a population over 500,000. Founded in 1336 CE by Harihara I and Bukka I, this empire ruled South India for over 200 years. The massive stone chariot here is not just a sculpture — it was the throne of Garuda, the divine eagle of Vishnu, used in festival processions.",
    mythology: "This land is Kishkindha — the mythical monkey kingdom of the Ramayana. Lord Rama himself walked these boulder-strewn hills, forging his alliance with the monkey god Hanuman and King Sugriva right here. The sacred Tungabhadra river flows as it did when Rama crossed it in search of Sita.",
    timetravel: "Step back to 1520 CE. You stand at the height of Vijayanagara's glory. The air fills with the scent of sandalwood and incense. Silk-clad merchants from Portugal and Persia crowd the bazaars. Temple elephants draped in gold cloth pass you by. The king's procession is announced by trumpets — this was once the most magnificent city in Asia.",
    architecture: "The Virupaksha Temple complex ahead uses a unique building technique — massive granite blocks fitted without mortar, relying purely on precise cutting and gravity. The 52-meter gopuram tower was built with corbelled arches, not true arches, making each stone self-supporting. Notice the elephant frieze — each of the 300 elephants is subtly different, carved by different artisans competing for royal patronage."
  },
  taj: {
    history: "Emperor Shah Jahan built this monument between 1632 and 1653 CE after his wife Mumtaz Mahal died giving birth to their 14th child. Over 20,000 artisans from across India and Central Asia labored 22 years. The white Makrana marble was brought 350 km from Rajasthan by a fleet of 1,000 elephants.",
    mythology: "Legend says Shah Jahan planned an identical black marble mausoleum for himself on the opposite bank of the Yamuna river. The two would be connected by a bridge of silver. But his son Aurangzeb imprisoned him before the dream could be realized. Shah Jahan spent his final years gazing at the Taj from the window of his Agra Fort prison cell.",
    timetravel: "It is 1648 CE. The Taj Mahal has just been completed. The grounds are bustling — not a tourist attraction, but a living mausoleum complex. Thousands of pilgrims, guards, and servants move about. The marble is blindingly white, the gardens perfectly manicured, the reflecting pool shimmering. A court musician plays the sitar. The air smells of rose water, sprinkled fresh each morning.",
    architecture: "The Taj appears to float because its 73-meter dome is slightly elongated — a bulbous shape that creates an optical illusion of being taller than the platform it sits on. The four minarets lean slightly outward — a deliberate engineering choice so that if they ever fell, they would fall away from the central tomb. The calligraphy on the arched entrance uses forced perspective — letters are larger at the top so they appear uniform to a viewer below."
  },
  ajanta: {
    history: "These 30 caves were carved between the 2nd century BCE and 6th century CE by Buddhist monks during monsoon retreats. They were then completely forgotten for over 1,200 years, swallowed by the jungle, until a British officer named John Smith literally stumbled upon them while hunting tigers in 1819.",
    mythology: "According to Buddhist legend, the bodhisattva in Cave 1's famous painting is Padmapani — an incarnation of compassion who chose to remain on Earth rather than enter nirvana, in order to help all suffering beings. His sad, downcast eyes are said to hold the weight of all human sorrow. Looking into them, monks claimed to feel their own compassion awakened.",
    timetravel: "It is 480 CE. These caves are alive with activity. Buddhist monks in saffron robes mix pigments made from lapis lazuli, malachite, and burnt bones. By torchlight — there was no other light — they paint scenes from the Jataka tales on wet plaster. The technique is like European fresco but invented independently. The smell of fresh plaster and mineral pigments fills the air.",
    architecture: "The paintings here were made using a sophisticated two-layer plastering technique. First, rough clay and vegetable fiber. Then a thin, smooth lime-plaster coat. The painters worked in total darkness, using oil lamps — you can still see the black lamp soot marks on the ceilings. Over 1,500 years later, the lapis lazuli blue remains vibrant because the mineral never fades."
  },
  varanasi: {
    history: "Varanasi is one of the world's oldest continuously inhabited cities — older than Jerusalem, older than Athens, older than Rome. The philosopher Mark Twain wrote: 'Benares is older than history, older than tradition, older even than legend, and looks twice as old as all of them put together.'",
    mythology: "Lord Shiva himself is said to whisper the Taraka mantra — the mantra of liberation — into the ears of the dying here. This is why Hindus come from across India to die in Kashi. Death here is not feared but celebrated. The soul is said to leap from the body like a spark of divine fire, freed from the endless cycle of rebirth immediately.",
    timetravel: "Step back to 1500 CE. The ghat steps descend into the golden Ganges at dawn. Hundreds of pilgrims immerse themselves in the holy water, praying to the rising sun. Priests chant mantras. Flower petals and oil lamps float downstream. A funeral pyre burns on the Manikarnika Ghat — it has been burning continuously for 3,000 years, never once extinguished.",
    architecture: "The 88 ghats of Varanasi are a masterpiece of fluid urban planning built between the 18th and 20th centuries. They are angled slightly toward the rising sun so that the first light of dawn illuminates the entire stairway simultaneously — a deliberate spiritual design. The steps descend at angles calculated against the river's flood levels, allowing use year-round."
  },
  konark: {
    history: "King Narasimhadeva I built this temple in 1250 CE to celebrate his military victory over Muslim invaders. The entire structure is shaped as the sun god Surya's chariot — 24 stone wheels (representing hours of the day), 7 horses (days of the week), and the main tower rising to the sun. The temple was partially destroyed — possibly by Mughal forces in the 16th century.",
    mythology: "The temple's 24 wheels are not just decorative. Each wheel is a precise sundial. Place a stick in the center hub and the shadow tells exact time to the nearest minute. Local legend says the temple's crowning stone was a massive lodestone (magnet) that disrupted the compasses of passing ships — earning it the name 'Black Pagoda' among Portuguese sailors.",
    timetravel: "It is 1280 CE. The Konark temple stands in its full glory — a 70-meter tower crowned in gold that you can see for 20 kilometers out at sea. Portuguese sailors use it as a navigation landmark. The temple complex buzzes with 3,000 dancers, musicians, and priests. The erotic carvings on the outer walls are not obscene — they are sacred, representing the full arc of human desire that must be experienced before spiritual liberation.",
    architecture: "The temple's master architect Bisu Maharana faced a structural crisis — the 70-meter tower kept collapsing during construction. According to legend, it was his 12-year-old son Dharmapada who solved the problem: a removable central support beam that locks all stones in place. The genius of the interlocking stone system means no mortar was used anywhere — pure geometric compression holds 50,000 tonnes of stone."
  },
  mysore: {
    history: "The Mysore Palace was rebuilt in its current Indo-Saracenic form in 1912 by British architect Henry Irwin, after the old wooden palace burned down during the royal wedding celebrations. The Wadiyar dynasty has ruled Mysore since 1399 — one of the world's longest-reigning royal families.",
    mythology: "The palace stands on the site where the demon Mahishasura was slain by the goddess Chamundeshwari — an event celebrated every year during Dasara with ten days of festivities. The entire city transforms: the palace glows with 100,000 lightbulbs, a golden howdah elephant procession moves through the streets, and the goddess's idol is carried on a golden chariot.",
    timetravel: "It is October 1945. The Dasara procession is underway. Maharaja Jayachamarajendra Wadiyar rides in a golden howdah (throne) mounted on the back of the royal elephant Balarama, dressed in robes encrusted with jewels. The palace blazes with 97,000 light bulbs. A crowd of 200,000 lines the streets. Every lamppost, balcony, and rooftop is packed with spectators for what was then called 'the greatest show on Earth.'",
    architecture: "The palace blends three distinct architectural traditions in one building: the domes are Mughal-style, the arches are Islamic, the pillars are Hindu, and the overall plan is Indo-Saracenic designed by a British architect. The Kalyana Mantapa (marriage hall) ceiling is an octagonal stained glass dome of French manufacture — among the finest in Asia. The floor is pure Italian marble. Yet the whole feels deeply Indian."
  }
};

let currentSite = 'hampi';
let currentMode = 'history';
let isScanning = false;
let speechSynth = window.speechSynthesis;

// Start AR
document.getElementById('startArBtn').addEventListener('click', () => {
  document.getElementById('arIntro').style.display = 'none';
  document.getElementById('arSimulator').style.display = 'block';
  loadSite('hampi');
});

// Site thumbs
document.querySelectorAll('.ar-thumb').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ar-thumb').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    loadSite(btn.dataset.site);
  });
});

// Mode thumbs
document.querySelectorAll('.ar-mode-mini').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ar-mode-mini').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMode = btn.dataset.mode;
    const modeNames = { history:'HISTORY MODE', mythology:'MYTHOLOGY MODE', timetravel:'TIME TRAVEL MODE', architecture:'ARCHITECTURE MODE' };
    document.getElementById('arModeLabel').textContent = modeNames[currentMode];
    // Re-scan with new mode if already scanned
    const overlay = document.getElementById('arInfoOverlay');
    if (overlay.style.display !== 'none') {
      updateStory();
    }
  });
});

// Scan button
document.getElementById('arScanBtn').addEventListener('click', () => {
  if (isScanning) return;
  startScan();
});

function loadSite(siteKey) {
  currentSite = siteKey;
  const s = AR_SITES[siteKey];
  document.getElementById('monument3d').textContent = s.icon;
  document.getElementById('arCameraBg').style.background = s.bg;
  // Reset
  document.getElementById('arInfoOverlay').style.display = 'none';
  document.getElementById('arFloatingTags').style.display = 'none';
  document.getElementById('arSiteBadge').innerHTML = `<span class="ar-pulse"></span> Ready to scan`;
}

function startScan() {
  isScanning = true;
  const scanLine = document.getElementById('arScanLine');
  document.getElementById('arSiteBadge').innerHTML = `<span class="ar-pulse"></span> Scanning...`;
  document.getElementById('arInfoOverlay').style.display = 'none';
  document.getElementById('arFloatingTags').style.display = 'none';

  // Re-trigger scan line animation
  scanLine.style.animation = 'none';
  scanLine.offsetHeight; // reflow
  scanLine.style.animation = 'scanDown 2s ease-in-out';

  setTimeout(() => {
    completeScan();
    isScanning = false;
  }, 2100);
}

function completeScan() {
  const s = AR_SITES[currentSite];
  // Update HUD
  document.getElementById('arSiteBadge').innerHTML = `<span class="ar-pulse"></span> ${s.name}`;
  // Update info overlay
  document.getElementById('arInfoIcon').textContent = s.icon;
  document.getElementById('arInfoName').textContent = s.name;
  document.getElementById('arInfoLoc').textContent = s.loc;
  // Show overlay
  document.getElementById('arInfoOverlay').style.display = 'block';
  updateStory();
  // Floating tags
  const tags = s.tags;
  document.getElementById('tag1').textContent = tags[0] || '';
  document.getElementById('tag2').textContent = tags[1] || '';
  document.getElementById('tag3').textContent = tags[2] || '';
  document.getElementById('arFloatingTags').style.display = 'block';
}

function updateStory() {
  const stories = AR_STORIES[currentSite];
  const story = stories ? (stories[currentMode] || stories.history) : 'Story not available.';
  const textEl = document.getElementById('arInfoText');
  textEl.textContent = '';
  // Typewriter effect
  let i = 0;
  const interval = setInterval(() => {
    textEl.textContent += story[i];
    i++;
    if (i >= story.length) clearInterval(interval);
  }, 12);
}

// Listen button
document.getElementById('arListenBtn').addEventListener('click', () => {
  if (!speechSynth) return;
  speechSynth.cancel();
  const stories = AR_STORIES[currentSite];
  const story = stories ? (stories[currentMode] || stories.history) : '';
  const utt = new SpeechSynthesisUtterance(story);
  utt.rate = 0.9; utt.pitch = 1;
  const voices = speechSynth.getVoices();
  const pref = voices.find(v => v.lang.startsWith('en-IN')) || voices.find(v => v.lang.startsWith('en'));
  if (pref) utt.voice = pref;
  speechSynth.speak(utt);
});

// Time Travel shortcut
document.getElementById('arTimeBtn').addEventListener('click', () => {
  currentMode = 'timetravel';
  document.querySelectorAll('.ar-mode-mini').forEach(b => {
    b.classList.toggle('active', b.dataset.mode === 'timetravel');
  });
  document.getElementById('arModeLabel').textContent = 'TIME TRAVEL MODE';
  if (document.getElementById('arInfoOverlay').style.display !== 'none') updateStory();
});

// Lang toggle (demo)
const langs = ['EN','हिन्दी','বাংলা','தமிழ்','తెలుగు'];
let langIdx = 0;
document.getElementById('arLangBtn').addEventListener('click', () => {
  langIdx = (langIdx + 1) % langs.length;
  document.getElementById('arLangBtn').textContent = '🌐 ' + langs[langIdx];
  if (langIdx > 0) {
    document.getElementById('arInfoText').textContent = 'AI is translating the story into ' + langs[langIdx] + '... (Connect to Claude API on the Explore page for real translation)';
  } else {
    updateStory();
  }
});

// Auto-scan on load after a small delay
setTimeout(() => {
  const sim = document.getElementById('arSimulator');
  if (sim.style.display !== 'none') startScan();
}, 800);
