// ─── SITE DATA ────────────────────────────────────────────────────────────────
const SITES = {
  victoria: {
    name: 'Victoria Memorial', icon: '🏛️', region: 'Maidan, Kolkata', tag: 'British Raj Era',
    facts: [
      { label: 'Built', value: '1906–1921 CE' }, { label: 'Architect', value: 'William Emerson' },
      { label: 'Material', value: 'Makrana white marble' }, { label: 'Dedicated to', value: 'Queen Victoria' },
      { label: 'Now houses', value: 'National Museum & Gallery' }, { label: 'Gardens', value: '64 acres of manicured lawns' }
    ]
  },
  howrah: {
    name: 'Howrah Bridge (Rabindra Setu)', icon: '🌉', region: 'Howrah–Kolkata', tag: 'Engineering Marvel',
    facts: [
      { label: 'Built', value: '1939–1943 CE' }, { label: 'Type', value: 'Cantilever truss bridge' },
      { label: 'Length', value: '705 metres' }, { label: 'Daily traffic', value: '~100,000 vehicles + 150,000 pedestrians' },
      { label: 'Special feature', value: 'No nuts or bolts — riveted construction' }, { label: 'Renamed', value: 'Rabindra Setu in 1965' }
    ]
  },
  marble_palace: {
    name: 'Marble Palace', icon: '🏰', region: 'Muktaram Babu Street, North Kolkata', tag: 'Zamindar Heritage',
    facts: [
      { label: 'Built', value: '1835 CE' }, { label: 'Built by', value: 'Raja Rajendra Mullick' },
      { label: 'Style', value: 'Neoclassical Greco-Roman' }, { label: 'Famous for', value: 'Marble floors, European paintings & sculptures' },
      { label: 'Resident', value: 'Mullick family still lives here' }, { label: 'Zoo', value: 'Private zoo with peacocks, ostriches & deer' }
    ]
  },
  kalighat: {
    name: 'Kalighat Temple', icon: '🛕', region: 'Kalighat, South Kolkata', tag: 'Shakti Peetha',
    facts: [
      { label: 'Age', value: '200+ years (current structure)' }, { label: 'Deity', value: 'Goddess Kali (Dakshina Kali)' },
      { label: 'Significance', value: 'One of 51 Shakti Peethas' }, { label: 'Connection', value: "Kolkata's name derived from Kalighat" },
      { label: 'Rebuilt', value: '1809 CE by Sabarna Roy Choudhury family' }, { label: 'Famous visitor', value: 'Ramakrishna Paramahansa, Swami Vivekananda' }
    ]
  },
  indian_coffee_house: {
    name: 'Indian Coffee House', icon: '☕', region: 'College Street, Kolkata', tag: 'Intellectual Heritage',
    facts: [
      { label: 'Established', value: '1942 CE' }, { label: 'Founded by', value: "Indian Coffee Workers' Cooperative Society" },
      { label: 'Famous for', value: 'Adda culture, intellectual debates' }, { label: 'Notable visitors', value: 'Satyajit Ray, Mrinal Sen, Sunil Gangopadhyay' },
      { label: 'Signature item', value: 'Coffee & toast with cutlet' }, { label: 'Song', value: 'Immortalised by Manna Dey\'s "Coffee House er sei adda"' }
    ]
  },
  dakshineswar: {
    name: 'Dakshineswar Kali Temple', icon: '⛩️', region: 'Dakshineswar, North Kolkata', tag: 'Ramakrishna Legacy',
    facts: [
      { label: 'Built', value: '1855 CE' }, { label: 'Built by', value: 'Rani Rashmoni' },
      { label: 'Deity', value: 'Goddess Bhavatarini Kali' }, { label: 'Famous for', value: "Ramakrishna Paramahansa's spiritual home" },
      { label: 'Architecture', value: 'Navaratna style (9 towers)' }, { label: 'Location', value: 'Banks of River Hooghly' }
    ]
  },
  college_street: {
    name: 'College Street (Boi Para)', icon: '📚', region: 'Central Kolkata', tag: 'Book Culture',
    facts: [
      { label: 'Age', value: '150+ year old book market' }, { label: 'Nickname', value: 'Boi Para (Book Quarter)' },
      { label: 'Institutions nearby', value: 'Presidency University, Calcutta University' },
      { label: 'Famous for', value: 'Second-hand rare books, academic texts' },
      { label: 'Coffee House', value: 'The legendary Indian Coffee House is here' }, { label: 'Fact', value: "One of the world's largest book markets" }
    ]
  },
  jorasanko: {
    name: 'Jorasanko Thakurbari', icon: '✍️', region: 'North Kolkata', tag: "Tagore's Home",
    facts: [
      { label: 'Built', value: '18th century CE' }, { label: 'Famous resident', value: 'Rabindranath Tagore (born here 1861)' },
      { label: 'Now houses', value: 'Rabindra Bharati University & Museum' },
      { label: 'Significance', value: "Birthplace of India's first Nobel Laureate" },
      { label: 'Tagore wrote', value: 'Gitanjali, Jana Gana Mana, Amar Shonar Bangla' }, { label: 'Also called', value: 'Tagore House' }
    ]
  },
  st_pauls: {
    name: "St. Paul's Cathedral", icon: '⛪', region: 'Cathedral Road, Kolkata', tag: 'Gothic Architecture',
    facts: [
      { label: 'Built', value: '1839–1847 CE' }, { label: 'Style', value: 'Gothic with Indo-Gothic elements' },
      { label: 'Material', value: 'Brick with stone facing' }, { label: 'Famous for', value: 'Largest stained glass windows in Asia' },
      { label: 'Height', value: 'Steeple at 57 metres' }, { label: 'Unique', value: 'Survived 1897 earthquake; rebuilt tower is unique design' }
    ]
  },
  park_street: {
    name: 'Park Street (Boi Mela Lane)', icon: '🎭', region: 'Central Kolkata', tag: 'Cultural Hub',
    facts: [
      { label: 'Original name', value: 'Burial Ground Road' }, { label: 'Renamed', value: 'After South Park Street Cemetery' },
      { label: 'Famous for', value: 'Restaurants, nightlife, Christmas celebrations' },
      { label: 'South Park Street Cemetery', value: 'British-era cemetery from 1767 CE' },
      { label: 'Cultural spot', value: "Trinca's, Mocambo, Flury's (since 1927)" },
      { label: 'Christmas', value: "Transforms into Kolkata's Christmas Capital every Dec" }
    ]
  },
  tram: {
    name: 'Kolkata Trams (WBTC)', icon: '🚃', region: 'Various routes, Kolkata', tag: 'Living Heritage',
    facts: [
      { label: 'Started', value: '1873 CE (horse-drawn); Electric from 1902' },
      { label: 'Significance', value: 'Only city in India still running trams' },
      { label: 'Route length', value: 'Esplanade to Tollygunge, Shyambazar & more' },
      { label: 'Cultural icon', value: "Symbol of Kolkata's soul & slower pace of life" },
      { label: 'Challenge', value: 'Declining due to traffic & modernisation' },
      { label: 'Conservation', value: 'Tram Museum at Nonapukur depot' }
    ]
  },
  kumartuli: {
    name: 'Kumartuli', icon: '🎨', region: 'North Kolkata', tag: 'Artisan Quarter',
    facts: [
      { label: 'Name meaning', value: 'Kumar = potter; Tuli = locality' },
      { label: 'Famous for', value: 'Clay idols of Goddess Durga, Kali & others' },
      { label: 'Season', value: 'Busiest before Durga Puja (Sep–Oct)' },
      { label: 'Craft age', value: '400+ year tradition' },
      { label: 'Material', value: 'Ganges clay, straw, bamboo' },
      { label: 'Annual output', value: 'Thousands of idols shipped across India & abroad' }
    ]
  }
};

// ─── PROMPT BUILDER ───────────────────────────────────────────────────────────
function buildPrompt(site, mode, language, customQ) {
  const s = SITES[site];
  // STRICT language instruction — respond ONLY in the chosen language
  const langInstruction = `CRITICAL LANGUAGE RULE: You MUST respond ENTIRELY and EXCLUSIVELY in ${language}. Do NOT mix languages. Do NOT use English words if the language is not English. Every single sentence must be in ${language} only. If ${language} is not English, do not write even one English word.`;

  const formatInstruction = `FORMAT RULE: Structure your response as exactly 6 bullet points. Each bullet point must start with "• " followed by a bold heading in this format: **Heading:** and then the content. Example: "• **Origins:** The story began when..."`;

  if (customQ) {
    return `${langInstruction}\n\n${formatInstruction}\n\nYou are KolkataLens, an expert AI heritage guide for Kolkata. The visitor is at ${s.name} in ${s.region} (${s.tag}).\n\nAnswer this question in 6 bullet points: "${customQ}"\n\nDraw on Kolkata's history, Bengali culture, architecture, and local stories.`;
  }

  const modeDetails = {
    history: `Historical narrative covering: founding & significance, the era and people who shaped it, key historical events, connection to Bengal's Renaissance or colonial history, and its role in Kolkata's identity today.`,
    mythology: `Mythology and legends covering: local Bengali folk stories, Hindu/Shakta mythological connections specific to Bengal, stories of saints or heroes, ritual origins, and mysterious or supernatural tales Kolkatans tell.`,
    architecture: `Architectural analysis covering: style and historical period, construction techniques and materials, unique architectural features, how colonial/Mughal/Bengal styles blend here, and engineering marvels or quirks.`,
    timetravel: `Time-travel narrative (second-person "You step into...") covering: what the visitor would see/hear/smell in old Kolkata, who would be there (zamindars, poets, priests), what daily Kolkata life looked like, the sounds of the city, and what has changed since.`,
    guide: `Warm guided tour covering: welcoming the visitor with Kolkata warmth, the most important things to observe right now, 2-3 fascinating facts most tourists don't know, practical tips and nearby gems, and a memorable emotional closing thought about this place's meaning.`
  };

  return `${langInstruction}\n\n${formatInstruction}\n\nYou are KolkataLens, an expert AI heritage guide for the City of Joy. The visitor is at ${s.name} in ${s.region}, Kolkata (${s.tag}).\n\nCreate a ${mode} narrative in exactly 6 bullet points:\n${modeDetails[mode] || modeDetails.history}`;
}

// ─── STATE ────────────────────────────────────────────────────────────────────
let currentSite = 'victoria';
let currentMode = 'history';
window.currentStory = '';
let apiKey = '';

// ─── DOM REFS ─────────────────────────────────────────────────────────────────
const storyBody    = document.getElementById('storyBody');
const storyFooter  = document.getElementById('storyFooter');
const factsStrip   = document.getElementById('factsStrip');
const factsGrid    = document.getElementById('factsGrid');
const generateBtn  = document.getElementById('generateBtn');
const btnText      = document.getElementById('btnText');
const btnIcon      = document.getElementById('btnIcon');
const apiKeyInput  = document.getElementById('apiKeyInput');
const saveKeyBtn   = document.getElementById('saveKeyBtn');
const askBtn       = document.getElementById('askBtn');
const customQ      = document.getElementById('customQuestion');

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const urlSite = new URLSearchParams(window.location.search).get('site');
  if (urlSite && SITES[urlSite]) selectSite(urlSite);
  else updateSiteHeader('victoria');
  renderFacts('victoria');
});

// ─── SITE SELECTION ───────────────────────────────────────────────────────────
document.getElementById('siteSelector').addEventListener('click', e => {
  const btn = e.target.closest('.site-btn');
  if (!btn) return;
  document.querySelectorAll('.site-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectSite(btn.dataset.site);
});

function selectSite(siteKey) {
  currentSite = siteKey;
  updateSiteHeader(siteKey);
  renderFacts(siteKey);
  resetStory();
}

function updateSiteHeader(siteKey) {
  const s = SITES[siteKey];
  document.getElementById('storyIcon').textContent = s.icon;
  document.getElementById('storySiteName').textContent = s.name;
  document.getElementById('storySiteLoc').textContent = `📍 ${s.region} · ${s.tag}`;
}

function renderFacts(siteKey) {
  const s = SITES[siteKey];
  factsStrip.style.display = 'block';
  factsGrid.innerHTML = s.facts.map(f => `
    <div class="fact-card">
      <div class="fact-label">${f.label}</div>
      <div class="fact-value">${f.value}</div>
    </div>
  `).join('');
}

// ─── MODE TABS ────────────────────────────────────────────────────────────────
document.querySelectorAll('.mode-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentMode = tab.dataset.mode;
    resetStory();
  });
});

function resetStory() {
  storyBody.innerHTML = `
    <div class="story-placeholder">
      <div class="big-emoji">${SITES[currentSite].icon}</div>
      <p>Click <strong style="color:var(--gold)">Generate Story</strong> to unlock the ${getModeLabel(currentMode)} of ${SITES[currentSite].name}.</p>
    </div>`;
  storyFooter.style.display = 'none';
  window.currentStory = '';
}

function getModeLabel(mode) {
  return { history:'history', mythology:'mythology', architecture:'architecture', timetravel:'time-travel story', guide:'guided tour' }[mode] || 'story';
}

// ─── GENERATE ─────────────────────────────────────────────────────────────────
generateBtn.addEventListener('click', () => generate(false));
askBtn.addEventListener('click', () => generate(true));

async function generate(isCustom) {
  const customQuestion = isCustom ? customQ.value.trim() : '';
  if (isCustom && !customQuestion) { customQ.focus(); return; }

  // Get language from world language picker
  const language = (window.getSelectedLanguage ? window.getSelectedLanguage() : 'English');
  const prompt = buildPrompt(currentSite, currentMode, language, customQuestion);

  setLoading(true);

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 1200,
        temperature: 0.8,
        messages: [
          {
            role: 'system',
            content: `You are KolkataLens, an expert AI heritage guide for Kolkata — the City of Joy. CRITICAL: You MUST respond ONLY in the language the user specifies. If they say Bengali, use only Bengali script. If Hindi, use only Devanagari. If English, use only English. NEVER mix languages. Always format your response as exactly 6 bullet points starting with "• **Heading:**" followed by content.`
          },
          { role: 'user', content: prompt }
        ]
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `API error ${response.status}`);
    }

    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content || '';
    window.currentStory = raw;
    renderStory(raw);
    storyFooter.style.display = 'flex';

  } catch (err) {
    storyBody.innerHTML = `
      <div class="error-msg">
        ⚠️ <strong>Something went wrong.</strong><br><br>
        ${err.message}<br><br>
        Please check your API key and try again.
      </div>`;
  } finally {
    setLoading(false);
  }
}

function setLoading(on) {
  generateBtn.disabled = on;
  askBtn.disabled = on;
  btnText.textContent = on ? 'Generating...' : 'Generate Story';
  btnIcon.textContent = on ? '⏳' : '✨';
  if (on) {
    storyBody.innerHTML = `
      <div style="text-align:center;padding:2rem 0">
        <div class="loading-dots"><span></span><span></span><span></span></div>
        <p style="color:var(--text3);font-size:0.85rem;margin-top:1rem">AI is weaving the story of ${SITES[currentSite].name}...</p>
      </div>`;
    storyFooter.style.display = 'none';
  }
}

// ─── RENDER STORY AS BULLET POINTS ───────────────────────────────────────────
function renderStory(raw) {
  // Parse bullet points — lines starting with "•" or "-" or numbered
  const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
  const bullets = [];
  let current = '';

  lines.forEach(line => {
    if (line.startsWith('•') || line.match(/^[-*]\s/) || line.match(/^\d+\.\s/)) {
      if (current) bullets.push(current);
      current = line.replace(/^[•\-*\d.]\s*/, '').trim();
    } else {
      current += (current ? ' ' : '') + line;
    }
  });
  if (current) bullets.push(current);

  // If no bullet structure detected, split by paragraph
  const points = bullets.length >= 2 ? bullets : raw.split(/\n\n+/).filter(p => p.trim());

  const html = points.map((point, i) => {
    const formatted = point
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, ' ');
    return `
      <div class="story-point">
        <div class="story-bullet">${i + 1}</div>
        <div class="story-point-text">${formatted}</div>
      </div>`;
  }).join('');

  storyBody.innerHTML = `<div class="story-text">${html}</div>`;
}

// ─── FOOTER ACTIONS ───────────────────────────────────────────────────────────
document.getElementById('copyBtn').addEventListener('click', () => {
  if (!window.currentStory) return;
  navigator.clipboard.writeText(window.currentStory).then(() => showToast('📋 Copied!'));
});

document.getElementById('shareBtn').addEventListener('click', () => {
  const s = SITES[currentSite];
  const text = `Discover ${s.name} with KolkataLens!\n\n${(window.currentStory || '').substring(0, 200)}...`;
  if (navigator.share) {
    navigator.share({ title: `KolkataLens — ${s.name}`, text, url: window.location.href });
  } else {
    navigator.clipboard.writeText(text).then(() => showToast('🔗 Copied!'));
  }
});

document.getElementById('regenerateBtn').addEventListener('click', () => generate(false));

saveKeyBtn && saveKeyBtn.addEventListener('click', () => {});
