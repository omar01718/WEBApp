// ========= State (persisted) =========
const KEY = 'redApoyo:v1';
const defaults = {
  name: 'Profe',
  streak: 3,
  moods: [],
  likedQuote: false,
  posts: [
    { id: 1, author: 'María L.', avatar: '👩‍🏫', time: 'Hace 2 h', text: 'Hoy logré que mis estudiantes se rieran de un chiste de matemáticas. Pequeñas victorias 💜', likes: 12, comments: ['¡Genial!', 'Cuéntanos el chiste 😄'] },
    { id: 2, author: 'Carlos R.', avatar: '👨‍🏫', time: 'Hace 5 h', text: 'A veces el agotamiento se siente enorme. Gracias por este espacio para hablarlo.', likes: 24, comments: ['Aquí estamos 🤗'] },
  ],
  joinedGroups: [],
  enrolled: [],
};
const state = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

const quotes = [
  '"Pequeños pasos también son grandes avances."',
  '"Cuidarte a ti también es enseñar."',
  '"Respira. Lo estás haciendo mejor de lo que crees."',
  '"Tu trabajo deja huella, incluso cuando no lo ves."',
  '"Hoy, ser amable contigo es suficiente."',
];

const groups = [
  { id: 'g1', emoji: '🧘', name: 'Docentes en calma', members: 128, desc: 'Mindfulness y respiración guiada.' },
  { id: 'g2', emoji: '🔬', name: 'Ciencias creativas', members: 86, desc: 'Ideas para clases dinámicas.' },
  { id: 'g3', emoji: '📚', name: 'Primaria solidaria', members: 240, desc: 'Comparte recursos y apoyo.' },
  { id: 'g4', emoji: '🎨', name: 'Arte en el aula', members: 64, desc: 'Proyectos creativos.' },
];

const resources = [
  { emoji: '🎧', title: 'Meditación 5 min', desc: 'Audio guiado para empezar el día.', type: 'audio' },
  { emoji: '📖', title: 'Guía: Límites sanos', desc: 'PDF con técnicas prácticas.', type: 'pdf' },
  { emoji: '🎥', title: 'Video: Autocompasión', desc: '8 minutos para reconectar.', type: 'video' },
  { emoji: '📝', title: 'Ejercicio: Diario de gratitud', desc: 'Plantilla descargable.', type: 'pdf' },
];

const activities = [
  { id: 'a1', emoji: '🤝', title: 'Taller: Manejo del estrés docente', when: 'Hoy 18:00', cupos: 12 },
  { id: 'a2', emoji: '🧠', title: 'Charla: Salud mental en el aula', when: 'Mié 19:00', cupos: 30 },
  { id: 'a3', emoji: '🌿', title: 'Reto 7 días de autocuidado', when: 'Empieza el lunes', cupos: 100 },
];

const messages = [
  { who: 'Ana P.', last: '¡Gracias por el consejo! 💜', time: '12:04', avatar: '👩' },
  { who: 'Grupo: Docentes en calma', last: 'Pedro: ¿alguien va al taller?', time: '11:20', avatar: '🧘' },
  { who: 'Luis M.', last: 'Te paso el PDF luego', time: 'Ayer', avatar: '👨' },
];

const community = [
  { name: 'Ana P.', role: 'Primaria', avatar: '👩‍🏫' },
  { name: 'Pedro G.', role: 'Secundaria · Mat', avatar: '👨‍🏫' },
  { name: 'Luisa T.', role: 'Inicial', avatar: '👩' },
  { name: 'Diego H.', role: 'Arte', avatar: '🧑‍🎨' },
];

// ========= Helpers =========
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

function go(view) {
  $$('.view').forEach(v => v.classList.toggle('hidden', v.dataset.view !== view));
  $$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.view === view));
  closeMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (view === 'foro') renderPosts();
  if (view === 'grupos') renderGroups();
  if (view === 'recursos') renderResources();
  if (view === 'actividades') renderActivities();
  if (view === 'mensajes') renderMessages();
  if (view === 'comunidad') renderCommunity();
  if (view === 'perfil') renderProfile();
}

// ========= Renderers =========
function renderPosts() {
  $('#postsList').innerHTML = state.posts.map(p => `
    <article class="post" data-id="${p.id}">
      <div class="post-head">
        <div class="post-avatar">${p.avatar}</div>
        <div><strong>${p.author}</strong><small>${p.time}</small></div>
      </div>
      <p>${p.text}</p>
      <div class="post-actions">
        <button data-action="like-post" data-id="${p.id}">❤️ <span>${p.likes}</span></button>
        <button data-action="comment-post" data-id="${p.id}">💬 <span>${p.comments.length}</span></button>
      </div>
      <div class="comments" id="comments-${p.id}"></div>
    </article>
  `).join('');
}

function renderGroups() {
  $('#groupsList').innerHTML = groups.map(g => {
    const joined = state.joinedGroups.includes(g.id);
    return `
      <div class="group-card">
        <div class="group-emoji">${g.emoji}</div>
        <div class="group-info">
          <strong>${g.name}</strong>
          <small>${g.members + (joined ? 1 : 0)} miembros</small>
          <p>${g.desc}</p>
        </div>
        <button class="btn-primary small ${joined ? 'ghost' : ''}" data-action="toggle-group" data-id="${g.id}">
          ${joined ? 'Salir' : 'Unirme'}
        </button>
      </div>
    `;
  }).join('');
}

function renderResources() {
  $('#resourcesList').innerHTML = resources.map((r,i) => `
    <div class="res-card">
      <div class="res-emoji">${r.emoji}</div>
      <div class="res-info"><strong>${r.title}</strong><p>${r.desc}</p></div>
      <button class="btn-primary small" data-action="open-resource" data-i="${i}">Abrir</button>
    </div>
  `).join('');
}

function renderActivities() {
  $('#activitiesList').innerHTML = activities.map(a => {
    const en = state.enrolled.includes(a.id);
    return `
      <div class="act-card">
        <div class="act-emoji">${a.emoji}</div>
        <div class="act-info">
          <strong>${a.title}</strong>
          <small>${a.when} · ${a.cupos} cupos</small>
        </div>
        <button class="btn-primary small ${en ? 'ghost' : ''}" data-action="toggle-enroll" data-id="${a.id}" data-title="${a.title}">
          ${en ? 'Cancelar' : 'Inscribirme'}
        </button>
      </div>
    `;
  }).join('');
}

function renderMessages() {
  $('#messagesList').innerHTML = messages.map(m => `
    <div class="msg-row" data-action="open-msg" data-who="${m.who}">
      <div class="msg-avatar">${m.avatar}</div>
      <div class="msg-info"><strong>${m.who}</strong><p>${m.last}</p></div>
      <small>${m.time}</small>
    </div>
  `).join('');
}

function renderCommunity() {
  $('#communityList').innerHTML = community.map(c => `
    <div class="com-row">
      <div class="msg-avatar">${c.avatar}</div>
      <div class="msg-info"><strong>${c.name}</strong><small>${c.role}</small></div>
      <button class="btn-primary small" data-action="follow" data-who="${c.name}">Seguir</button>
    </div>
  `).join('');
}

function renderProfile() {
  $('#profileName').textContent = state.name;
  $('#nameInput').value = state.name;
  $('#statPosts').textContent = state.posts.filter(p => p.author === state.name).length;
  $('#statMoods').textContent = state.moods.length;
  $('#statStreak').textContent = state.streak;
}

function refreshHome() {
  $('#userName').textContent = state.name;
  $('#streakDays').textContent = state.streak;
}

// ========= Menu =========
const overlay = $('#overlay');
function openMenu() { $('#sideMenu').classList.add('open'); overlay.classList.add('show'); }
function closeMenu() { $('#sideMenu').classList.remove('open'); overlay.classList.remove('show'); closeModals(); }
overlay.addEventListener('click', closeMenu);

// ========= Modals =========
function openModal(id) { $('#' + id).classList.add('show'); overlay.classList.add('show'); }
function closeModals() { $$('.modal').forEach(m => m.classList.remove('show')); }

// ========= Chat =========
const chatBody = $('#chatBody');
function addChat(text, who='bot') {
  const div = document.createElement('div');
  div.className = 'bubble ' + who;
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}
function botReply(userText) {
  const t = userText.toLowerCase();
  let reply = 'Cuéntame más, te escucho. 💜';
  if (/(estres|estrés|cansad|agotad)/.test(t)) reply = 'Es válido sentirte así. ¿Probamos una respiración guiada de 1 minuto?';
  else if (/(triste|mal|llor)/.test(t)) reply = 'Lamento que te sientas así. Estoy aquí contigo. ¿Quieres hablar de lo que pasó?';
  else if (/(feliz|content|bien|gracias)/.test(t)) reply = '¡Me alegra mucho leerte! 🌟 ¿Qué hizo que hoy fuera distinto?';
  else if (/(ayuda|ayudame|ayúdame)/.test(t)) reply = 'Por supuesto. Cuéntame brevemente qué está pasando.';
  else if (/(hola|buenas)/.test(t)) reply = `¡Hola, ${state.name}! ¿Cómo estás hoy?`;
  setTimeout(() => addChat(reply, 'bot'), 600);
}
function openChat() {
  if (!chatBody.dataset.init) {
    addChat(`¡Hola, ${state.name}! Soy Psicologonrobot 🤖 ¿Cómo te sientes hoy?`, 'bot');
    chatBody.dataset.init = '1';
  }
  openModal('chatModal');
}
$('#chatForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const text = input.value.trim();
  if (!text) return;
  addChat(text, 'me');
  input.value = '';
  botReply(text);
});

// ========= Foro =========
$('#postForm').addEventListener('submit', e => {
  e.preventDefault();
  const ta = e.target.querySelector('textarea');
  const text = ta.value.trim();
  if (!text) return;
  state.posts.unshift({
    id: Date.now(), author: state.name, avatar: '🙂', time: 'Ahora', text, likes: 0, comments: []
  });
  save(); renderPosts(); ta.value = ''; $('#charCount').textContent = '0';
  toast('Publicación compartida 💜');
});
$('#postForm textarea').addEventListener('input', e => {
  $('#charCount').textContent = e.target.value.length;
});

// ========= Global click delegation =========
document.addEventListener('click', e => {
  const t = e.target.closest('[data-action]');
  if (!t) return;
  const a = t.dataset.action;

  if (a === 'go') return go(t.dataset.view);
  if (a === 'go-home') return go('home');
  if (a === 'menu') return openMenu();
  if (a === 'close-menu') return closeMenu();
  if (a === 'close-modal' || a === 'close-chat') return closeModals();
  if (a === 'open-chat') return openChat();
  if (a === 'notifications') return openModal('notifModal');
  if (a === 'profile') return go('perfil');

  if (a === 'like-quote') {
    state.likedQuote = !state.likedQuote;
    t.textContent = state.likedQuote ? '♥' : '♡';
    t.classList.toggle('liked', state.likedQuote);
    save();
  }
  if (a === 'new-quote') {
    const q = quotes[Math.floor(Math.random()*quotes.length)];
    $('#quoteText').textContent = q;
  }
  if (a === 'inscribir') {
    toast(`¡Te inscribiste a "${t.dataset.taller}"! 🎉`);
    t.textContent = 'Inscrito ✓';
    t.classList.add('ghost');
    t.disabled = true;
  }
  if (a === 'toggle-group') {
    const id = t.dataset.id;
    const i = state.joinedGroups.indexOf(id);
    if (i >= 0) { state.joinedGroups.splice(i,1); toast('Saliste del grupo'); }
    else { state.joinedGroups.push(id); toast('¡Te uniste al grupo! 👥'); }
    save(); renderGroups();
  }
  if (a === 'toggle-enroll') {
    const id = t.dataset.id;
    const i = state.enrolled.indexOf(id);
    if (i >= 0) { state.enrolled.splice(i,1); toast('Inscripción cancelada'); }
    else { state.enrolled.push(id); toast(`¡Inscrito en "${t.dataset.title}"! 🎉`); }
    save(); renderActivities();
  }
  if (a === 'open-resource') {
    const r = resources[t.dataset.i];
    toast(`Abriendo: ${r.title}`);
  }
  if (a === 'like-post') {
    const p = state.posts.find(p => p.id == t.dataset.id);
    p.likes++; save(); t.querySelector('span').textContent = p.likes;
  }
  if (a === 'comment-post') {
    const id = t.dataset.id;
    const text = prompt('Tu comentario:');
    if (!text) return;
    const p = state.posts.find(p => p.id == id);
    p.comments.push(text); save(); renderPosts();
    toast('Comentario añadido');
  }
  if (a === 'open-msg') {
    toast(`Chat con ${t.dataset.who} (demo)`);
  }
  if (a === 'follow') {
    t.textContent = 'Siguiendo ✓';
    t.classList.add('ghost'); t.disabled = true;
    toast(`Sigues a ${t.dataset.who}`);
  }
  if (a === 'save-name') {
    const v = $('#nameInput').value.trim() || 'Profe';
    state.name = v; save(); refreshHome(); renderProfile();
    toast('Nombre actualizado ✓');
  }
  if (a === 'reset') {
    if (confirm('¿Borrar todos tus datos locales?')) {
      localStorage.removeItem(KEY); location.reload();
    }
  }
});

// ========= Moods =========
$$('.moods button').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.moods button').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    const mood = +btn.dataset.mood;
    state.moods.push({ mood, t: Date.now() });
    save();
    const msgs = ['Lo siento mucho, estoy aquí 💜', 'Respira, esto también pasa 🌿', 'Está bien sentirte así 🤍', '¡Qué bueno! Sigue así 🌟', '¡Excelente! Contagia esa energía ✨'];
    $('#moodFeedback').textContent = msgs[mood-1];
  });
});

// ========= Init =========
refreshHome();
