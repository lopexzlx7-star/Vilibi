const profilePic = document.getElementById('profilePic');
const usernameEl = document.getElementById('username');
const bioEl = document.getElementById('bio');
const userPosts = document.getElementById('userPosts');

// Carrega dados simulados
let user = {
  username: 'isaqdasilva',
  bio: 'Meu perfil VELVIT',
  posts: [1,2,3]
};

usernameEl.textContent = user.username;
bioEl.textContent = user.bio;

// Exibe posts do usuário
user.posts.forEach(p => {
  const post = document.createElement('div');
  post.classList.add('glass-container', 'post');
  post.innerHTML = `<img src="assets/logo.png" class="post-img"><p>Meu post ${p}</p>`;
  userPosts.appendChild(post);
});

// Clique duplo na foto → mudar
profilePic.addEventListener('dblclick', () => {
  const newPic = prompt('URL nova foto:');
  if(newPic) profilePic.src = newPic;
});