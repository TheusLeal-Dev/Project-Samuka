document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  const resposta = await fetch('http://localhost:3000/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await resposta.json();

  if (resposta.ok) {
    alert('Usuário registrado com sucesso!');
    window.location.href = 'login.html';
  } else {
    alert(data.message || 'Erro ao registrar usuário.');
  }
});
