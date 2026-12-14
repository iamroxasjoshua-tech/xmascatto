// @ts-nocheck
const $ = (id) => document.getElementById(id);

const screen   = $('envelope-screen');
const envelope = $('envelope');
const labelEl  = $('label-text');
const hint     = $('hint');
const win      = $('window');
const title    = $('title');
const sub      = $('subtitle');
const yes      = $('yes');
const no       = $('no');
const final    = $('final');
const img      = $('xmas-img');
const imgWrap  = document.querySelector('.img-wrap');

// ---------- Sounds ----------
const sounds = {
  open:  new Audio('sounds/open.mp3'),
  dodge: new Audio('sounds/boing.mp3'),
  yes:   new Audio('sounds/yay.mp3'),
  music: new Audio('sounds/jingle.mp3'),
};
sounds.music.loop = true;
sounds.music.volume = 0.3;
sounds.open.volume  = 0.8;
sounds.dodge.volume = 0.3;
sounds.yes.volume   = 0.4;


function play(name) {
  const s = sounds[name];
  s.currentTime = 0;
  s.play().catch(() => {});
  let musicAllowed = true;

function startMusic() {
  if (musicAllowed && sounds.music.paused) {
    sounds.music.play().catch(() => {});
  }
}

// if anything pauses the music, bring it back
sounds.music.addEventListener('pause', () => {
  setTimeout(startMusic, 100);
});
}
// ---------- Text ----------
labelEl.textContent = '(1)new message from Santa';
hint.textContent = "tap the envelope (it's not a virus, promise)";
title.textContent = 'Will you give me 1 million dollars? HOE HOE HOE 🎅';
sub.textContent = 'Please im broke 🥺';

const noLines = [
  'Nah',
  'Are you sure?? 🥺',
  'uwu',
  '🥺 🥺 🥺',
  'Santa is watching 👀',
  'Think of the cat 🐱',
  'I will cry. I am serious.',
  'Even the Grinch said yes',
  'Rude. Just rude.',
  'Last chance... ',
];

const subLines = [
  'Bro, the button literally ran away from you.',
  'This is not a multiple choice, by the way.',
  'The cat is judging you right now.',
  'Fun fact: u gay',
  'You could just press the green one, you know.',
  'Santa saw that. Santa writes things down.',
  'I wil remember this 😒',
  'The No button has a family to feed, stop chasing it.',
  'This is why u single',
];

// ---------- Snow ----------
const snowBox = $('bg-snow');
const flakes = ['❄', '❅', '❆', '•'];
for (let i = 0; i < 45; i++) {
  const f = document.createElement('span');
  f.className = 'snowflake';
  f.textContent = flakes[Math.floor(Math.random() * flakes.length)];
  f.style.left = Math.random() * 100 + 'vw';
  f.style.fontSize = 10 + Math.random() * 18 + 'px';
  f.style.animationDuration = 6 + Math.random() * 8 + 's';
  f.style.animationDelay = -Math.random() * 12 + 's';
  snowBox.appendChild(f);
}

// ---------- Open envelope ----------
let opened = false;
envelope.addEventListener('click', () => {
  if (opened) return;
  opened = true;
  play('open');
  play('music');
  envelope.classList.add('opening');
  hint.textContent = 'opening... (please clap)';
  setTimeout(() => {
    screen.classList.add('hidden');
    win.classList.remove('hidden');
    win.classList.add('pop');
  }, 600);
});

// ---------- Runaway "No" button ----------
let noCount = 0;
let lastDodge = 0;
const MAX_DODGES = 9;

function dodge(e) {
  if (e) e.preventDefault();
  const now = Date.now();
  if (now - lastDodge < 250) return; // avoid double-count on touch devices
  lastDodge = now;
  noCount++;
  play('dodge');

  // The No button gives up
  if (noCount >= MAX_DODGES) {
    no.remove();
    sub.textContent = 'The "No" button has resigned because of your stincky ass. Only one option left 🫡';
    yes.style.fontSize = '1.8rem';
    return;
  }

  // Move to <body> so "fixed" works (the window has a transform)
  if (no.parentElement !== document.body) {
    const rect = no.getBoundingClientRect();
    no.style.left = rect.left + 'px';
    no.style.top = rect.top + 'px';
    document.body.appendChild(no);
    no.classList.add('flying');
    void no.offsetWidth; // let the browser register the start position
  }

  no.textContent = noLines[Math.min(noCount, noLines.length - 1)];
  const w = no.offsetWidth, h = no.offsetHeight;
  no.style.left = 10 + Math.random() * (window.innerWidth - w - 20) + 'px';
  no.style.top = 10 + Math.random() * (window.innerHeight - h - 20) + 'px';

  // Yes gets bigger, text gets sassier
  yes.style.fontSize = Math.min(1.05 + noCount * 0.12, 2) + 'rem';
  sub.textContent = subLines[Math.min(noCount, subLines.length - 1)];
}

no.addEventListener('pointerenter', dodge);
no.addEventListener('click', dodge);

// ---------- Fake window controls ----------
document.querySelectorAll('.ctrls i').forEach((btn) => {
  btn.addEventListener('click', () => {
    win.classList.remove('shake');
    void win.offsetWidth;
    win.classList.add('shake');
    sub.textContent = "Nice try. You can't minimize";
  });
});

// ---------- Yes! ----------
function confetti() {
  const bits = ['🎉', '🎄', '⭐', '🎁', '❄', '🍪', '🔔', '🖕🏻'];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('span');
    c.className = 'confetti';
    c.textContent = bits[Math.floor(Math.random() * bits.length)];
    c.style.left = Math.random() * 100 + 'vw';
    c.style.fontSize = 16 + Math.random() * 18 + 'px';
    c.style.animationDuration = 2 + Math.random() * 2.5 + 's';
    c.style.animationDelay = Math.random() * 0.8 + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6000);
  }
}

  yes.addEventListener('click', () => {
  play('yes');
  img.src = 'img/happy.jpeg';   // your happy cat (use your exact file name)
  no.remove();
  $('buttons').classList.add('hidden');
  sub.classList.add('hidden');
  title.textContent = 'YAYYY! 🎉';
  final.textContent = "Happi happi happi";
  final.style.fontSize = '1.05rem';
  final.classList.remove('hidden');
  imgWrap.classList.add('party');
  confetti();
  setTimeout(confetti, 1500);
});

// ---------- Image fallback ----------
img.addEventListener('error', () => {
  const span = document.createElement('span');
  span.className = 'img-fallback';
  span.textContent = '🐱🎄';
  img.replaceWith(span);
});
