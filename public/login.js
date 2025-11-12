document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  const resposta = await fetch('http://localhost:3000/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await resposta.json();

  if (resposta.ok) {
    alert('Login realizado com sucesso!');
    // Salva o ID e nome do usuário no navegador
    localStorage.setItem('usuario', JSON.stringify(data.usuario));
    window.location.href = 'index.html';
  } else {
    alert(data.message || 'Usuário ou senha incorretos!');
  }
});
