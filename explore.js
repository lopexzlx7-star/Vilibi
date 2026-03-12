const searchInput = document.getElementById('searchInput');
const searchHistory = document.getElementById('searchHistory');
const exploreFeed = document.getElementById('exploreFeed');

// Carrega histórico
let history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
renderHistory();

// Busca
searchInput.addEventListener('keypress', e => {
  if(e.key === 'Enter' && searchInput.value.trim()){
    const term = searchInput.value.trim();
    addToHistory(term);
    searchInput.value = '';
    loadExplore(term);
  }
});

function addToHistory(term){
  history = history.filter(t => t !== term);
  history.unshift(term);
  if(history.length > 5) history.pop();
  localStorage.setItem('searchHistory', JSON.stringify(history));
  renderHistory();
}

function renderHistory(){
  searchHistory.innerHTML = '';
  history.forEach(item => {
    const div = document.createElement('div');
    div.textContent = item + ' ❌';
    div.addEventListener('click', () => {
      history = history.filter(t => t !== item);
      localStorage.setItem('searchHistory', JSON.stringify(history));
      renderHistory();
    });
    searchHistory.appendChild(div);
  });
}

// Carrega posts da busca
function loadExplore(term){
  exploreFeed.innerHTML = `<p>Resultados para "${term}"</p>`;
  for(let i=1; i<=5; i++){
    const post = document.createElement('div');
    post.classList.add('glass-container', 'post');
    post.innerHTML = `<img src="assets/logo.png" class="post-img"><p>${term} Post ${i}</p>`;
    exploreFeed.appendChild(post);
  }
}