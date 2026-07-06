/* ==========================================================================
   THE MIDNIGHT CASE FILES — shared script
   ========================================================================== */

/* ---------------------------------------------------------------------
   CASE DATA
   --------------------------------------------------------------------- */
const CASES = {
  "001": {
    num: "Case #001",
    title: "The Missing Necklace",
    status: "Unsolved",
    story: `During a candlelit dinner at Ashworth Hall, the emerald necklace kept in Lady Ashworth's private vault vanished sometime between the soup course and dessert. The vault was locked, the household staff swear no one entered the study, and yet the jewel case sat empty when the safe was reopened at midnight. Four people had reason to want that necklace gone — a family bound by debt, secrets, and old grudges.`,
    evidence: [
      { type: "Photograph", label: "Family portrait, necklace visible", icon: "necklace" },
      { type: "Fingerprint", label: "Print lifted from the vault handle", icon: "fingerprint" },
      { type: "Handwritten Note", label: "Torn page, sums scribbled in the margin", icon: "note" },
      { type: "Newspaper Clipping", label: "Pawnshop ledger entry, initials 'E.P.'", icon: "newspaper" },
      { type: "Map", label: "Sketch of the hall's servant corridors", icon: "map" }
    ],
    suspects: [
      { img: "images/image01.png", name: "Edmund Ashworth", age: 34, occupation: "Nephew, gambler", motive: "Owes a fortune to bookmakers across town.", alibi: "Claims he never left the study — no one can confirm it.", suspicion: 70 },
      { img: "images/image02.png", name: "Clara Voss", age: 26, occupation: "Housemaid", motive: "Was to be dismissed without pay the following week.", alibi: "Seen in the kitchen by the cook the whole evening.", suspicion: 35 },
      { img: "images/image03.png", name: "Mr. Horace Pemberton", age: 52, occupation: "Family solicitor", motive: "Has been quietly siphoning the estate's funds for years.", alibi: "Says he left the party early, feeling unwell.", suspicion: 85 },
      { img: "images/image04.png", name: "Lily Ashworth", age: 19, occupation: "Daughter of the house", motive: "Needs money to elope against her mother's wishes.", alibi: "Retired to her room after the soup course.", suspicion: 30 }
    ],
    timeline: [
      { time: "7:45 PM", text: "Guests arrive; the necklace is seen on Lady Ashworth during greetings." },
      { time: "8:30 PM", text: "Soup is served; Mr. Pemberton excuses himself, citing a headache." },
      { time: "8:50 PM", text: "A servant notices the study door ajar, though it is normally locked." },
      { time: "9:15 PM", text: "Lady Ashworth retires to freshen up and finds the vault standing open." },
      { time: "Midnight", text: "The safe is searched properly — the necklace is confirmed missing." }
    ],
    culprit: "Mr. Horace Pemberton",
    explanation: `As executor of the estate, Pemberton was the only guest with a spare vault key. The pawnshop ledger recovered the next morning bears the initials "E.P." and a description matching the necklace exactly — sold under an alias two towns over, in a hand that matches his own correspondence. His "headache" gave him the ten unwatched minutes he needed, and the fingerprint on the vault handle belongs to no one else present that night.`
  },

  "002": {
    num: "Case #002",
    title: "The Abandoned Mansion",
    status: "Unsolved",
    story: `Blackwood Manor has stood empty for a decade, ever since its groundskeeper vanished without a word. Local teenagers dared each other to spend a night inside and instead found his remains sealed behind a false wall in the cellar. Someone in this quiet town has been keeping a very old secret — and the manor's return to the market this spring may be exactly why it's finally come loose.`,
    evidence: [
      { type: "Newspaper Clipping", label: "1916 article: groundskeeper reported missing", icon: "newspaper" },
      { type: "Map", label: "Blueprint showing an unlisted cellar room", icon: "map" },
      { type: "Handwritten Note", label: "Ledger page recording a 'final payment'", icon: "note" },
      { type: "Fingerprint", label: "Print on a rusted cellar key", icon: "fingerprint" },
      { type: "Photograph", label: "Old photo of the manor's inheritance signing", icon: "necklace" }
    ],
    suspects: [
      { img: "images/image05.png", name: "Walter Finch", age: 61, occupation: "Current manor owner", motive: "Inherited the estate the same month the groundskeeper disappeared.", alibi: "Says he was abroad at the time — passport records are missing.", suspicion: 88 },
      { img: "images/image06.png", name: "Rosalind Finch", age: 58, occupation: "Walter's sister", motive: "Contested the will and lost everything to Walter.", alibi: "Was living in the city, confirmed by neighbours.", suspicion: 25 },
      { img: "images/image07.png", name: "Douglas Hale", age: 45, occupation: "Land developer", motive: "Wants the 'haunted' manor devalued so he can buy it cheaply.", alibi: "Only moved to town five years ago — after the disappearance.", suspicion: 20 },
      { img: "images/image08.png", name: "Agnes Cobb", age: 74, occupation: "Former housemaid", motive: "Knew the groundskeeper was about to expose a forged will.", alibi: "Retired to her cottage that same week and rarely left it since.", suspicion: 55 }
    ],
    timeline: [
      { time: "1916, Spring", text: "The groundskeeper discovers irregularities in the inheritance paperwork." },
      { time: "1916, April", text: "He is last seen arguing with Walter Finch near the cellar stairs." },
      { time: "1916, May", text: "Walter formally inherits the estate; the groundskeeper is reported missing." },
      { time: "This Year", text: "Teenagers exploring the manor find a sealed false wall in the cellar." },
      { time: "This Week", text: "Remains and a rusted key are recovered from behind the wall." }
    ],
    culprit: "Walter Finch",
    explanation: `The ledger page found nearby records a "final payment" dated the very week the groundskeeper vanished — in Walter's handwriting, not his sister's. The rusted cellar key carries a print matching Walter's known prints from a decades-old permit application, and the forged will the groundskeeper had discovered names Walter as sole heir only after a suspicious late amendment. He silenced the one man who could unravel his inheritance, then quietly walled off the truth.`
  },

  "003": {
    num: "Case #003",
    title: "The Silent Witness",
    status: "Unsolved",
    story: `Miss Odette Marchand, blind since childhood, lives alone in the apartment below where a young violinist was found dead of a single wound. Odette heard everything — footsteps, a raised voice, a door — but saw nothing at all. Her testimony is the case's only real thread, and four people who visited that apartment that night each have a reason to hope she misheard something.`,
    evidence: [
      { type: "Handwritten Note", label: "Unfinished letter ending mid-sentence", icon: "note" },
      { type: "Photograph", label: "Violin case left open, instrument missing", icon: "necklace" },
      { type: "Map", label: "Building layout marking every entrance used that night", icon: "map" },
      { type: "Fingerprint", label: "Print on the doorknob, partially smudged", icon: "fingerprint" },
      { type: "Newspaper Clipping", label: "Concert review naming a jealous rival", icon: "newspaper" }
    ],
    suspects: [
      { img: "images/image09.png", name: "Marcus Voss", age: 29, occupation: "Ex-boyfriend, fellow musician", motive: "Was publicly humiliated when she ended their engagement.", alibi: "Claims he was rehearsing alone — no witnesses.", suspicion: 80 },
      { img: "images/image10.png", name: "Sabine Chen", age: 27, occupation: "Rival violinist", motive: "Lost the concertmaster seat to the victim two weeks prior.", alibi: "Was at a dinner with colleagues until late.", suspicion: 30 },
      { img: "images/image11.png", name: "Mr. Delacroix", age: 63, occupation: "Landlord", motive: "Victim owed three months of unpaid rent.", alibi: "Was collecting rent from another tenant on the floor above.", suspicion: 40 },
      { img: "images/image12.png", name: "Helene Marchand", age: 24, occupation: "Odette's niece", motive: "Believed the victim was a bad influence on her aunt.", alibi: "Says she was visiting Odette the whole evening.", suspicion: 20 }
    ],
    timeline: [
      { time: "8:00 PM", text: "Odette hears the victim practising scales, as she does every evening." },
      { time: "8:40 PM", text: "A visitor arrives; Odette hears two distinct sets of footsteps." },
      { time: "8:52 PM", text: "Raised voices, then a heavy object striking the floor." },
      { time: "8:55 PM", text: "A door closes; only one set of footsteps descends the stairs." },
      { time: "9:30 PM", text: "A neighbour finds the apartment door ajar and calls for help." }
    ],
    culprit: "Marcus Voss",
    explanation: `Odette recalled the visitor's footsteps favoured the left foot slightly — a limp Marcus has carried since a childhood injury, confirmed by his own doctor's records. The smudged print on the doorknob partially matches his, and the concert review found at the scene was clipped and kept by the victim herself, suggesting she feared him enough to document his jealousy. His "rehearsing alone" alibi cannot be verified by anyone, unlike every other suspect's account.`
  },

  "004": {
    num: "Case #004",
    title: "The Midnight Letter",
    status: "Unsolved",
    story: `Senator Whitfield received an anonymous letter threatening to expose a scandal buried for twenty years, demanding silence money by midnight. He paid. Three days later, the letter's courier was found dead at the harbor, the ransom missing from his coat. Someone close to the Senator seems to have wanted that secret to stay buried far more than the blackmailer ever did.`,
    evidence: [
      { type: "Handwritten Note", label: "Original blackmail letter, unsigned", icon: "note" },
      { type: "Newspaper Clipping", label: "Scandal story from twenty years prior", icon: "newspaper" },
      { type: "Map", label: "Harbor district route the courier walked that night", icon: "map" },
      { type: "Fingerprint", label: "Print on the ransom envelope", icon: "fingerprint" },
      { type: "Photograph", label: "Courier photographed leaving the Senator's office", icon: "necklace" }
    ],
    suspects: [
      { img: "images/image13.png", name: "Neil Faraday", age: 31, occupation: "Senator's personal assistant", motive: "Named in the old scandal as the one who could prove it true.", alibi: "Says he was filing paperwork at the office until 11 PM.", suspicion: 82 },
      { img: "images/image14.png", name: "Senator Whitfield", age: 57, occupation: "Elected official", motive: "Wants the scandal buried permanently, at any cost.", alibi: "Was at a public dinner, seen by dozens of guests.", suspicion: 20 },
      { img: "images/image15.png", name: "Priya Anand", age: 40, occupation: "Investigative journalist", motive: "Has chased this exact scandal for years without proof.", alibi: "Was on a train out of the city that entire evening.", suspicion: 15 },
      { img: "images/image16.png", name: "Douglas Kray", age: 35, occupation: "Rival campaign manager", motive: "Would benefit enormously if the scandal broke publicly.", alibi: "Attended the same public dinner as the Senator.", suspicion: 25 }
    ],
    timeline: [
      { time: "Day 1", text: "The blackmail letter arrives at the Senator's residence." },
      { time: "Day 1, Night", text: "The Senator quietly arranges the ransom payment." },
      { time: "Day 2", text: "A courier is hired through an intermediary to deliver the money." },
      { time: "Day 3, 10:40 PM", text: "The courier is last seen walking toward the harbor district." },
      { time: "Day 3, 11:20 PM", text: "The courier is found dead; the ransom money is gone." }
    ],
    culprit: "Neil Faraday",
    explanation: `Faraday's own name appears in the twenty-year-old scandal file, which he had unrestricted access to as the Senator's assistant — meaning he had both the knowledge to write the letter and the motive to make sure no courier lived to describe who paid whom. The print on the ransom envelope matches his employment records, and the photograph shows him, not a stranger, meeting the courier outside the office that final night. His alibi of "filing paperwork" cannot explain the sighting.`
  }
};

/* ---------------------------------------------------------------------
   PAGE TRANSITIONS
   --------------------------------------------------------------------- */
function initPageTransitions(){
  const overlay = document.createElement('div');
  overlay.className = 'page-fade';
  document.body.appendChild(overlay);

  document.body.classList.add('entering');
  window.addEventListener('pageshow', () => {
    document.body.classList.add('entering');
  });

  document.querySelectorAll('a[data-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if(!href || href.startsWith('#')) return;
      e.preventDefault();
      overlay.classList.add('active');
      setTimeout(() => { window.location.href = href; }, 480);
    });
  });
}

/* ---------------------------------------------------------------------
   TYPEWRITER EFFECT
   --------------------------------------------------------------------- */
function typewriter(el, text, speed = 45, onDone){
  el.textContent = '';
  let i = 0;
  (function tick(){
    if(i <= text.length){
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(tick, speed);
    } else if (onDone) {
      onDone();
    }
  })();
}

/* ---------------------------------------------------------------------
   AMBIENT "DETECTIVE MUSIC" — procedurally generated, no external files
   --------------------------------------------------------------------- */
const AmbientAudio = (() => {
  let ctx, gainNode, noiseNode, droneNodes = [], playing = false;

  function makeCrackleBuffer(context){
    const bufferSize = context.sampleRate * 2;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const data = buffer.getChannelData(0);
    for(let i=0;i<bufferSize;i++){
      data[i] = (Math.random() * 2 - 1) * (Math.random() < 0.002 ? 1 : 0.03);
    }
    return buffer;
  }

  function start(){
    if(playing) return;
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    gainNode = ctx.createGain();
    gainNode.gain.value = 0.18;
    gainNode.connect(ctx.destination);

    // vinyl crackle
    const crackleSource = ctx.createBufferSource();
    crackleSource.buffer = makeCrackleBuffer(ctx);
    crackleSource.loop = true;
    const crackleGain = ctx.createGain();
    crackleGain.gain.value = 0.5;
    crackleSource.connect(crackleGain).connect(gainNode);
    crackleSource.start();
    noiseNode = crackleSource;

    // low noir drone (two detuned oscillators)
    [110, 110.6].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const oGain = ctx.createGain();
      oGain.gain.value = 0.22;
      osc.connect(oGain).connect(gainNode);
      osc.start();
      droneNodes.push(osc);
    });

    playing = true;
  }

  function stop(){
    if(!playing) return;
    droneNodes.forEach(o => { try{ o.stop(); }catch(e){} });
    droneNodes = [];
    if(noiseNode){ try{ noiseNode.stop(); }catch(e){} noiseNode = null; }
    playing = false;
  }

  function toggle(){
    if(playing){ stop(); return false; }
    else { start(); return true; }
  }

  return { toggle, isPlaying: () => playing };
})();

function initMusicToggle(){
  const btn = document.querySelector('.music-toggle');
  if(!btn) return;
  btn.addEventListener('click', () => {
    const nowPlaying = AmbientAudio.toggle();
    btn.textContent = nowPlaying ? '♪ Music: On' : '♪ Music: Off';
  });
}

/* ---------------------------------------------------------------------
   EVIDENCE ICONS (inline SVG, hand-drawn line style)
   --------------------------------------------------------------------- */
const ICONS = {
  necklace: `<svg viewBox="0 0 100 100" fill="none" stroke="#333748" stroke-width="3"><path d="M20 25 Q50 65 80 25"/><circle cx="50" cy="68" r="8" fill="#7a5046" stroke="#333748"/><circle cx="20" cy="25" r="4"/><circle cx="80" cy="25" r="4"/></svg>`,
  fingerprint: `<svg viewBox="0 0 100 100" fill="none" stroke="#333748" stroke-width="2.5"><path d="M50 20 C30 20 20 35 20 50 C20 70 35 85 50 85"/><path d="M50 28 C35 28 28 40 28 50 C28 65 38 78 50 78"/><path d="M50 36 C40 36 36 44 36 50 C36 60 42 70 50 70"/><path d="M50 44 C45 44 44 47 44 50 C44 55 47 61 50 61"/><path d="M50 20 C70 20 80 35 80 50 C80 70 65 85 50 85" opacity="0"/></svg>`,
  note: `<svg viewBox="0 0 100 100" fill="none" stroke="#333748" stroke-width="2.5"><rect x="18" y="12" width="64" height="76" rx="2"/><line x1="28" y1="30" x2="72" y2="30"/><line x1="28" y1="42" x2="72" y2="42"/><line x1="28" y1="54" x2="60" y2="54"/><line x1="28" y1="66" x2="65" y2="66"/></svg>`,
  map: `<svg viewBox="0 0 100 100" fill="none" stroke="#333748" stroke-width="2.5"><path d="M15 25 L38 15 L62 25 L85 15 L85 75 L62 85 L38 75 L15 85 Z"/><line x1="38" y1="15" x2="38" y2="75"/><line x1="62" y1="25" x2="62" y2="85"/><path d="M45 45 L58 60" stroke="#a81f24" stroke-width="3"/><circle cx="58" cy="60" r="4" fill="#a81f24" stroke="none"/></svg>`,
  newspaper: `<svg viewBox="0 0 100 100" fill="none" stroke="#333748" stroke-width="2.5"><path d="M15 20 H70 V78 L15 78 Z"/><path d="M70 20 L85 25 V83 L30 83 L30 78" /><line x1="22" y1="32" x2="63" y2="32"/><line x1="22" y1="42" x2="63" y2="42"/><line x1="22" y1="50" x2="45" y2="50"/><line x1="22" y1="58" x2="45" y2="58"/><line x1="22" y1="66" x2="45" y2="66"/></svg>`,
  suspect: `<svg viewBox="0 0 100 100" fill="none" stroke="#e2574f" stroke-width="3"><circle cx="50" cy="35" r="18"/><path d="M18 88 C18 62 35 55 50 55 C65 55 82 62 82 88"/></svg>`
};

/* ---------------------------------------------------------------------
   CONFETTI BURST — plays only on a correct verdict
   --------------------------------------------------------------------- */
function fireConfetti(originEl){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:950;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resize(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  const rect = originEl ? originEl.getBoundingClientRect() : null;
  const originX = rect ? rect.left + rect.width / 2 : canvas.width / 2;
  const originY = rect ? rect.top + rect.height / 2 : canvas.height / 2;

  const colors = ['#e2574f', '#a81f24', '#c1272d', '#e7e2d6', '#8c7a54'];
  const particles = [];
  const count = 160;

  for(let i = 0; i < count; i++){
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 11;
    particles.push({
      x: originX, y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 6,
      size: 5 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 14,
      shape: Math.random() < 0.5 ? 'rect' : 'circle',
      gravity: 0.28 + Math.random() * 0.18,
      drag: 0.978
    });
  }

  let frame = 0;
  const maxFrames = 150;

  function animate(){
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, 1 - frame / maxFrames);
      if(p.shape === 'rect'){
        ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    if(frame < maxFrames){
      requestAnimationFrame(animate);
    } else {
      window.removeEventListener('resize', resize);
      canvas.remove();
    }
  }
  requestAnimationFrame(animate);
}

/* ---------------------------------------------------------------------
   CASE PAGE BUILDER
   --------------------------------------------------------------------- */
function initCasePage(){
  const params = new URLSearchParams(window.location.search);
  const id = params.get('case') || '001';
  const data = CASES[id];
  const root = document.getElementById('case-root');
  if(!data || !root) return;

  document.title = `${data.num} — ${data.title} | The Midnight Case Files`;

  document.getElementById('case-num').textContent = data.num;
  document.getElementById('case-title').textContent = data.title;
  document.getElementById('case-status').textContent = data.status;

  // STORY
  const storyP = document.getElementById('story-text');
  typewriter(storyP, data.story, 12);

  // EVIDENCE
  const board = document.getElementById('evidence-board');
  data.evidence.forEach((clue, i) => {
    const div = document.createElement('div');
    div.className = 'clue';
    div.style.setProperty('--tilt', `${(i % 2 === 0 ? -1 : 1) * (2 + (i % 3))}deg`);
    div.innerHTML = `
      <div class="clue-type">${clue.type}</div>
      <div class="icon-box">${ICONS[clue.icon] || ICONS.note}</div>
      <div class="clue-label">${clue.label}</div>
    `;
    div.addEventListener('click', () => openClueModal(clue));
    board.appendChild(div);
  });

  // SUSPECTS
  const suspectGrid = document.getElementById('suspect-grid');
  data.suspects.forEach(s => {
    const div = document.createElement('div');
    div.className = 'suspect-card';
    div.innerHTML = `
      <div class="photo-frame"><img src="${s.img}" alt="${s.name}" loading="lazy"></div>
      <h3>${s.name}</h3>
      <div class="role">${s.occupation}</div>
      <dl>
        <dt>Age</dt><dd>${s.age}</dd>
        <dt>Motive</dt><dd>${s.motive}</dd>
        <dt>Alibi</dt><dd>${s.alibi}</dd>
      </dl>
      <div class="suspicion-meter">
        <div class="bar"><div class="fill" style="width:${s.suspicion}%"></div></div>
        <div class="label">Suspicion Level: ${s.suspicion}%</div>
      </div>
    `;
    suspectGrid.appendChild(div);
  });

  // TIMELINE
  const tl = document.getElementById('timeline-list');
  data.timeline.forEach(ev => {
    const div = document.createElement('div');
    div.className = 'tl-item';
    div.innerHTML = `<div class="tl-time">${ev.time}</div><div class="tl-text">${ev.text}</div>`;
    tl.appendChild(div);
  });

  // VERDICT
  const choiceGrid = document.getElementById('suspect-choice-grid');
  let selected = null;
  data.suspects.forEach(s => {
    const btn = document.createElement('div');
    btn.className = 'suspect-choice';
    btn.textContent = s.name;
    btn.addEventListener('click', () => {
      choiceGrid.querySelectorAll('.suspect-choice').forEach(c => c.classList.remove('selected'));
      btn.classList.add('selected');
      selected = s.name;
      document.getElementById('verdict-submit').disabled = false;
    });
    choiceGrid.appendChild(btn);
  });

  document.getElementById('verdict-submit').addEventListener('click', () => {
    if(!selected) return;
    const resultBox = document.getElementById('verdict-result');
    const outcome = document.getElementById('verdict-outcome');
    const culpritName = document.getElementById('verdict-culprit');
    const explain = document.getElementById('verdict-explain');

    const isCorrect = selected === data.culprit;
    outcome.textContent = isCorrect ? 'Case Closed — Correct Deduction!' : 'Not Quite, Detective...';
    outcome.className = 'outcome ' + (isCorrect ? 'correct' : 'wrong');
    culpritName.textContent = `The true culprit was: ${data.culprit}`;
    explain.textContent = data.explanation;
    resultBox.classList.add('show');
    resultBox.scrollIntoView({ behavior:'smooth', block:'center' });

    if(isCorrect){
      fireConfetti(outcome);
    }
  });

  // TABS
  const tabs = document.querySelectorAll('.case-tabs button');
  const panels = document.querySelectorAll('.case-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.panel).classList.add('active');
    });
  });
}

function openClueModal(clue){
  const bg = document.getElementById('clue-modal-bg');
  document.getElementById('clue-modal-type').textContent = clue.type;
  document.getElementById('clue-modal-icon').innerHTML = ICONS[clue.icon] || ICONS.note;
  document.getElementById('clue-modal-label').textContent = clue.label;
  bg.classList.add('active');
}

function initClueModal(){
  const bg = document.getElementById('clue-modal-bg');
  if(!bg) return;
  bg.addEventListener('click', (e) => { if(e.target === bg) bg.classList.remove('active'); });
  document.getElementById('clue-modal-close').addEventListener('click', () => bg.classList.remove('active'));
}

/* ---------------------------------------------------------------------
   CASES LIST PAGE — folder open animation before navigating
   --------------------------------------------------------------------- */
function initFolderNav(){
  document.querySelectorAll('.folder').forEach(folder => {
    folder.addEventListener('click', () => {
      if(folder.classList.contains('opening')) return;
      folder.classList.add('opening');
      const href = folder.dataset.href;
      setTimeout(() => { window.location.href = href; }, 550);
    });
  });
}

/* ---------------------------------------------------------------------
   HOME PAGE TAGLINE TYPEWRITER (loops)
   --------------------------------------------------------------------- */
function initHeroTagline(){
  const el = document.getElementById('tagline');
  if(!el) return;
  const text = el.dataset.text || el.textContent;
  function loop(){
    typewriter(el, text, 55, () => {
      setTimeout(() => {
        el.textContent = '';
        setTimeout(loop, 400);
      }, 2600);
    });
  }
  loop();
}

/* ---------------------------------------------------------------------
   INIT
   --------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initPageTransitions();
  initMusicToggle();
  initHeroTagline();
  initFolderNav();
  initClueModal();
  initCasePage();
});