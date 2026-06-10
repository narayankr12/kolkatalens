const SITE_INFO = {
  victoria:   { name:'Victoria Memorial', icon:'🏛️', loc:'Maidan, Kolkata', tag:'British Raj Era', color:'#1a2a3a', desc:'A magnificent white marble palace built 1906–1921, dedicated to Queen Victoria. Designed by William Emerson in a blend of British and Mughal styles, it now houses a museum of colonial art and Kolkata\'s history. The surrounding 64-acre garden is a beloved public space.' },
  howrah:     { name:'Howrah Bridge (Rabindra Setu)', icon:'🌉', loc:'Howrah–Kolkata', tag:'Engineering Marvel', color:'#2a1a0a', desc:'One of the world\'s busiest cantilever bridges, carrying over 100,000 vehicles daily since 1943. Built without a single nut or bolt — purely riveted — this iconic steel structure is the unmistakable symbol of Kolkata, spanning the Hooghly River with breathtaking grace.' },
  marble_palace: { name:'Marble Palace', icon:'🏰', loc:'Muktaram Babu Street, North Kolkata', tag:'Zamindar Heritage', color:'#1a1a2a', desc:'A Greek-columned neoclassical mansion built in 1835 by Raja Rajendra Mullick, with marble floors, European Old Masters paintings, Flemish stained glass, and a private zoo with peacocks. Remarkably, the Mullick family still lives here — making it a living piece of Kolkata\'s aristocratic past.' },
  kalighat:   { name:'Kalighat Kali Temple', icon:'🛕', loc:'Kalighat, South Kolkata', tag:'Shakti Peetha', color:'#3a0a0a', desc:'One of the 51 sacred Shakti Peethas of Hinduism, where the right toe of Goddess Sati fell according to legend. The city of Kolkata itself likely derives its name from this temple. Ramakrishna Paramahansa and Swami Vivekananda both drew deep spiritual inspiration from this living temple.' },
  indian_coffee_house: { name:'Indian Coffee House', icon:'☕', loc:'College Street, Central Kolkata', tag:'Intellectual Heritage', color:'#2a1a08', desc:'Since 1942, this legendary café has been the beating heart of Kolkata\'s intellectual and artistic life. Satyajit Ray, Mrinal Sen, Ritwik Ghatak, Sunil Gangopadhyay, and countless freedom fighters held their most passionate debates here. Immortalised in Manna Dey\'s beloved song.' },
  dakshineswar: { name:'Dakshineswar Kali Temple', icon:'⛩️', loc:'Dakshineswar, North Kolkata', tag:'Ramakrishna Legacy', color:'#1a2a1a', desc:'Built in 1855 by the visionary Rani Rashmoni on the banks of the Hooghly, this navaratna-style temple complex is where Sri Ramakrishna Paramahansa had his divine visions and reached spiritual ecstasy. The temple blends devotion, art, and Bengal\'s spiritual revolution.' },
  college_street: { name:'College Street (Boi Para)', icon:'📚', loc:'Central Kolkata', tag:'Book Culture', color:'#0a1a2a', desc:'One of the world\'s largest concentrations of bookshops and second-hand books, stretching for kilometres in the shadow of Presidency University and Calcutta University. Generations of Bengali intellectuals, students, and dreamers have browsed these stalls for rare volumes since the 19th century.' },
  jorasanko:  { name:'Jorasanko Thakurbari', icon:'✍️', loc:'Chitpur Road, North Kolkata', tag:'Tagore\'s Home', color:'#1a0a1a', desc:'The ancestral home of the Tagore family, where Rabindranath Tagore was born in 1861. The sprawling mansion witnessed the Bengal Renaissance firsthand — music, poetry, drama, and philosophy all flourished here. Now home to Rabindra Bharati University and a magnificent museum of Tagore\'s life.' },
  st_pauls:   { name:'St. Paul\'s Cathedral', icon:'⛪', loc:'Cathedral Road, Kolkata', tag:'Gothic Architecture', color:'#0a0a1a', desc:'Built between 1839–1847, this Gothic cathedral with Indo-Gothic adaptations is home to Asia\'s finest stained glass windows. Its unique tower — rebuilt after the 1897 earthquake — is unlike any other Gothic spire in the world. An island of quiet grandeur in the heart of Kolkata.' },
  park_street: { name:'Park Street', icon:'🎭', loc:'Central Kolkata', tag:'Cultural Hub', color:'#1a0a0a', desc:'Kolkata\'s most cosmopolitan street, famous for Flury\'s (est. 1927), Trinca\'s, Mocambo, and the atmospheric South Park Street Cemetery from 1767. Every December it transforms into an illuminated Christmas paradise — and year-round it hums with the city\'s most electric social energy.' },
  tram:       { name:'Kolkata Trams', icon:'🚃', loc:'Esplanade to Tollygunge & more', tag:'Living Heritage', color:'#0a2a1a', desc:'Kolkata runs India\'s only surviving tram network — electric trams have rattled and clanged through these streets since 1902. Yellow and cream, slow and majestic, they are Kolkata\'s most beloved anachronism. Activists, poets, and residents have fought hard to keep them running against modern traffic.' },
  kumartuli:  { name:'Kumartuli', icon:'🎨', loc:'Shyambazar, North Kolkata', tag:'Artisan Quarter', color:'#2a1a08', desc:'In a warren of narrow lanes, master potters (kumars) have shaped Goddess Durga out of Ganges clay for over 400 years. Every year before Durga Puja, thousands of idols are born here — painted with vibrant natural colours, adorned, and shipped across India and the world. A UNESCO-recognized craft tradition.' }
};

// Render site list
const siteListEl = document.getElementById('siteListItems');
Object.entries(SITE_INFO).forEach(([key, s]) => {
  const div = document.createElement('div');
  div.className = 'site-list-item';
  div.dataset.site = key;
  div.innerHTML = `<span class="item-emoji">${s.icon}</span><span class="item-name">${s.name}</span><span class="item-region">${s.loc.split(',')[0]}</span>`;
  div.addEventListener('click', () => showSiteInfo(key));
  siteListEl.appendChild(div);
});

// Map pin clicks
document.querySelectorAll('.map-pin').forEach(pin => {
  pin.addEventListener('click', () => {
    const site = pin.dataset.site;
    if (SITE_INFO[site]) showSiteInfo(site);
  });
});

function showSiteInfo(siteKey) {
  const s = SITE_INFO[siteKey];
  const card = document.getElementById('mapInfoCard');

  document.querySelectorAll('.site-list-item').forEach(el => {
    el.style.background = el.dataset.site === siteKey ? 'rgba(245,200,100,0.08)' : '';
    el.style.borderLeft = el.dataset.site === siteKey ? '2px solid var(--gold)' : '';
  });

  card.innerHTML = `
    <div class="map-info-content visible">
      <div class="map-info-img" style="background:linear-gradient(135deg,#1a1005,${s.color})">
        <span style="font-size:3rem">${s.icon}</span>
      </div>
      <div class="map-info-body">
        <span class="map-info-tag">${s.tag}</span>
        <div class="map-info-name">${s.name}</div>
        <div class="map-info-loc">📍 ${s.loc}</div>
        <p class="map-info-desc">${s.desc}</p>
        <div class="map-info-actions">
          <a href="explore.html?site=${siteKey}" class="map-info-btn">✨ AI Story</a>
          <button class="map-info-btn ghost" onclick="zoomPin('${siteKey}')">📍 Show on Map</button>
        </div>
      </div>
    </div>`;
}

function zoomPin(siteKey) {
  const pin = document.querySelector(`.map-pin[data-site="${siteKey}"]`);
  if (!pin) return;
  document.querySelectorAll('.map-pin circle:first-child').forEach(c => {
    c.style.opacity = '0.2';
  });
  const firstCircle = pin.querySelector('circle:first-child');
  if (firstCircle) {
    firstCircle.style.opacity = '0.6';
    firstCircle.style.r = '16';
    setTimeout(() => { firstCircle.style.r = '10'; firstCircle.style.opacity = '0.2'; }, 1500);
  }
  pin.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.map-pin').forEach(pin => {
      if (filter === 'all' || pin.dataset.type === filter) {
        pin.classList.remove('hidden');
      } else {
        pin.classList.add('hidden');
      }
    });
  });
});
