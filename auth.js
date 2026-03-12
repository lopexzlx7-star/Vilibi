const btnLogin = document.getElementById('btnLogin');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorText = document.getElementById('error');

// Simulação login
btnLogin.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  if(username && password){
    // Salva login e idade simulada
    localStorage.setItem('loggedIn', true);
    let age = parseInt(prompt('Informe sua idade:'));
    localStorage.setItem('userAge', age);
    if(age < 18){
      alert('Conteúdo explícito bloqueado para menores de 18 anos.');
    }
    window.location.href='index.html';
  } else {
    errorText.style.display = 'block';
  }
});