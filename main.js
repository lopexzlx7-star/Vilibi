// Elementos
const feed = document.getElementById('feed');
const navIcons = document.querySelectorAll('.nav-icon');

// Função para verificar se está offline
function checkOffline() {
  if(!navigator.onLine){
    feed.innerHTML = `
      <div class="glass-container offline-message">
        <h2>Você está offline 😢</h2>
        <p>Conecte-se à internet para carregar o feed.</p>
      </div>
    `;
  } else {
    loadPosts();
  }
}

// Função para carregar posts (simulado)
function loadPosts() {
  if(!navigator.onLine) return; // Não carrega se offline
  feed.innerHTML = '';
  for(let i=1; i<=10; i++){
    const post = document.createElement('div');
    post.classList.add('glass-container', 'post');
    post.innerHTML = `
      <img src="assets/logo.png" class="post-img">
      <div class="post-actions">
        <span class="like">♡</span>
      </div>
      <p class="post-reader">Descrição do post ${i}</p>
    `;

    // Curtir duplo clique
    post.querySelector('.post-img').addEventListener('dblclick', () => {
      const like = post.querySelector('.like');
      like.textContent = '❤️';
      like.classList.add('animate-like');
      setTimeout(() => like.classList.remove('animate-like'), 800);
    });

    feed.appendChild(post);
  }
}

// Navbar clique
document.getElementById('navInicio').addEventListener('click', () => {
  setActiveNav('navInicio');
  loadPosts(); // Atualiza feed
});

document.getElementById('navCriar').addEventListener('click', () => alert('Abrir criar post'));
document.getElementById('navPerfil').addEventListener('click', () => window.location.href='profile.html');

// Função para setar nav ativo
function setActiveNav(id){
  navIcons.forEach(icon => icon.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Gestos swipe
let startX = 0, startY = 0;
document.body.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
});

document.body.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;
  if(Math.abs(dx) > Math.abs(dy)){ // horizontal
    if(dx > 50) alert('Swipe direita → abrir criar post');
    if(dx < -50) window.location.href='profile.html'; // esquerda → perfil
  } else { // vertical
    if(dy < -50) window.location.href='explore.html'; // cima → explorar
  }
});

// Detectar offline/online
window.addEventListener('load', checkOffline);
window.addEventListener('online', loadPosts);
window.addEventListener('offline', checkOffline);