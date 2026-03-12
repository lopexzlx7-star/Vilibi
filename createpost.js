const createButton = document.getElementById('navCriar'); // Botão + na navbar
let currentFile = null;

// Abre modal criar post
createButton.addEventListener('click', () => {
  const modal = document.createElement('div');
  modal.classList.add('modal');
  modal.innerHTML = `
    <div class="modal-content glass-container">
      <h2>Pré-visualização do Post</h2>
      <input type="file" id="postImage" accept="image/*">
      <textarea id="postReader" placeholder="Texto do post (máx 100 palavras)"></textarea>
      <input type="text" id="postHashtags" placeholder="#hashtags">
      <input type="text" id="postLink" placeholder="Link opcional">
      <div class="modal-buttons">
        <button id="cancelPost">Cancelar</button>
        <button id="publishPost">Publicar</button>
      </div>
      <div id="preview"></div>
    </div>
  `;
  document.body.appendChild(modal);

  // Fechar modal ao clicar fora
  modal.addEventListener('click', e => {
    if(e.target === modal) modal.remove();
  });

  // Cancelar
  document.getElementById('cancelPost').addEventListener('click', () => modal.remove());

  // Pré-visualização da imagem
  const postImage = document.getElementById('postImage');
  const preview = document.getElementById('preview');
  postImage.addEventListener('change', e => {
    const reader = new FileReader();
    reader.onload = function(ev){
      currentFile = ev.target.result;
      preview.innerHTML = `<img src="${currentFile}" class="post-img">`;
    }
    reader.readAsDataURL(postImage.files[0]);
  });

  // Publicar post
  document.getElementById('publishPost').addEventListener('click', () => {
    if(!currentFile) return alert('Escolha uma imagem.');
    const readerText = document.getElementById('postReader').value;
    const hashtags = document.getElementById('postHashtags').value;
    const link = document.getElementById('postLink').value;

    // Criar post no feed
    const feed = document.getElementById('feed');
    if(feed){
      const post = document.createElement('div');
      post.classList.add('glass-container', 'post');
      post.innerHTML = `
        <img src="${currentFile}" class="post-img">
        <div class="post-actions"><span class="like">♡</span></div>
        <p class="post-reader">${readerText}</p>
        <p class="hashtags">${hashtags}</p>
        <p class="link">${link}</p>
      `;
      // Curtição duplo clique
      post.querySelector('.post-img').addEventListener('dblclick', () => {
        const like = post.querySelector('.like');
        like.textContent = '❤️';
        like.classList.add('animate-like');
        setTimeout(()=>like.classList.remove('animate-like'), 800);
      });
      feed.prepend(post);
    }
    modal.remove();
  });
});