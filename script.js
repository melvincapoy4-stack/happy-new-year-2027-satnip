// EDIT EVERYTHING HERE
const CONFIG = {
  password: "2022",
  song: "bawat-daan.mp3", // put your own copy of the song in this folder with this name
  messages: [ // add, edit or delete { } blocks
    { title: "Our first date", date: "09-07-25", text: "Hindi ko alam kung ano ang mararamdaman ko that time kasi mix emotion e, diko alam un na pala ung simula." },
    { title: "For your hard days", date: "Anytime", text: "Hindi mo kailangan maging malakas palagi, handa akong maging sandalan mo kapag napapagod ka." },
    { title: "The little things", date: "2026", text: "Sa simpleng kamusta at tanong na kumain kana ba? at sa lahat ng pag alala mo sakin, alam ko kung gaano mo nga talaga ako kamahal" },
    { title: "Thank you", date: "December 2026", text: "Salamat na dumating ka sa buhay ko, salamat sa pagintindi, pakikinig, pananatili, at higit sa lahat ur'e being YOU" }
  ],
  memories: [
    { date: "09-07-25", moment: "Our first conversation", caption: "Where it all began.", photo: "photos/1.jpg" },
    { date: "Date here", moment: "A day to remember", caption: "I still smile about this one.", photo: "photos/2.jpg" },
    { date: "Date here", moment: "Our little adventure", caption: "Anywhere is nice with you.", photo: "photos/3.jpg" },
    { date: "December 2026", moment: "Closing the year", caption: "Still here, still us.", photo: "photos/4.jpg" }
  ]
};
const $ = s => document.querySelector(s);
const pages = document.querySelectorAll('.page');
const audio = $('#audio');
let current = 0;

function show(n) {
  pages[current].classList.remove('active');
  current = n;
  pages[n].classList.add('active');
  $('#dots').hidden = n === 0;
  $('#dots').textContent = [0, 1, 2, 3].map(i => i === n ? '♥' : '♡').join('');
  $('#dots').setAttribute('aria-label', `Page ${n + 1} of 4`);
  scrollTo(0, 0);
  // Music plays from page 2 to the last page
  $('#sound').hidden = n === 0;
  if (n === 0) audio.pause(); else if (audio.paused) play();
}
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => show(+b.dataset.go));

// Page 1: password
$('#lock').onsubmit = e => {
  e.preventDefault();
  const form = $('#lock');
  if ($('#pass').value.trim() !== CONFIG.password) {
    $('#oops').textContent = 'Oops! Try again, my love. ♡';
    form.classList.remove('shake');
    void form.offsetWidth;
    form.classList.add('shake');
    return;
  }
  $('#oops').textContent = '';
  form.classList.add('open');
  $('#padlock').textContent = '🔓';
  burst();
  setTimeout(() => show(1), 1300);
};

// Small helper to build elements safely
function make(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
}

// Page 2: letters
CONFIG.messages.forEach(m => {
  const box = make('article', 'card letterbox');
  const env = make('button', 'env');
  env.setAttribute('aria-label', 'Open letter: ' + m.title);
  env.setAttribute('aria-expanded', false);
  env.onclick = () => env.setAttribute('aria-expanded', box.classList.toggle('open'));
  box.append(env, make('h3', '', m.title), make('small', '', m.date), make('p', 'message', m.text + ' ♡'));
  $('#letters').append(box);
});

// Page 3: photos
CONFIG.memories.forEach((m, i) => {
  const card = make('figure', 'polaroid');
  const frame = make('div', 'frame', '🌷');
  const setPhoto = src => {
    const img = make('img');
    img.alt = m.moment;
    img.onerror = () => frame.replaceChildren('🌷');
    img.src = src;
    frame.replaceChildren(img);
  };
  if (m.photo) setPhoto(m.photo);
  card.append(frame, make('figcaption', '', m.caption), make('small', '', m.date));
  $('#album').append(card);
});

// Music: one mute / unmute button
function icon() {
  const on = !audio.paused && !audio.muted;
  $('#sound').textContent = on ? '🔊' : '🔇';
  $('#sound').setAttribute('aria-label', on ? 'Mute music' : 'Unmute music');
  $('#sound').title = on ? 'Mute' : 'Unmute';
}
function play() { audio.play().catch(icon); }
audio.onplay = audio.onpause = audio.onvolumechange = icon;
$('#sound').onclick = () => {
  if (audio.paused) { audio.muted = false; play(); }
  else audio.muted = !audio.muted;
};
audio.src = CONFIG.song;

// Floating hearts, flowers and sparkles
function float() {
  const el = make('span', '', ['♡', '💗', '🌸', '🌿', '✨'][Math.floor(Math.random() * 5)]);
  el.style.left = Math.random() * 100 + '%';
  el.style.fontSize = 14 + Math.random() * 16 + 'px';
  el.style.animationDuration = 7 + Math.random() * 6 + 's';
  el.onanimationend = () => el.remove();
  $('#float').append(el);
}
function burst() { for (let i = 0; i < 35; i++) setTimeout(float, i * 70); }
setInterval(() => document.hidden || float(), 900);
$('#bloom').onclick = burst;
