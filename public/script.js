// Verifica login
const usuario = JSON.parse(localStorage.getItem('usuario'));
if (!usuario) {
  alert('Você precisa estar logado!');
  window.location.href = 'login.html';
}

// Botão sair
document.getElementById('logout').addEventListener('click', () => {
  localStorage.removeItem('usuario');
  window.location.href = 'login.html';
});

// Adicionar gasto
document.getElementById('form-gasto').addEventListener('submit', async (e) => {
  e.preventDefault();
  const descricao = document.getElementById('descricao').value;
  const valor = document.getElementById('valor').value;
  const data = document.getElementById('data').value;

  await fetch('http://localhost:3000/gastos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ descricao, valor, data, usuario_id: usuario.id })
  });

  document.getElementById('form-gasto').reset();
  carregarGastos();
});

// Carregar gastos
async function carregarGastos() {
  const resp = await fetch(`http://localhost:3000/gastos/${usuario.id}`);
  const dados = await resp.json();
  const tbody = document.querySelector('#tabela-gastos tbody');
  tbody.innerHTML = '';

  dados.forEach(g => {
    const linha = `<tr>
      <td>${g.descricao}</td>
      <td>R$ ${parseFloat(g.valor).toFixed(2)}</td>
      <td>${g.data}</td>
    </tr>`;
    tbody.innerHTML += linha;
  });
}

carregarGastos();
