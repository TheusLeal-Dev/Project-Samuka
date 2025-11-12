const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Caminho do banco
const db = new sqlite3.Database(path.join(__dirname, '../database.db'), (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco:', err);
  } else {
    console.log('Banco conectado com sucesso!');
  }
});

// ====================== TABELAS ======================

// Tabela de usuários
db.run(`CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT
)`);

// Tabela de gastos
db.run(`CREATE TABLE IF NOT EXISTS gastos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  descricao TEXT,
  valor REAL,
  data TEXT,
  usuario_id INTEGER,
  FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
)`);

// ====================== FRONTEND ======================

// Servir arquivos da pasta "public"
app.use(express.static(path.join(__dirname, '../public')));

// ====================== ROTAS USUÁRIOS ======================

// Registrar novo usuário
app.post('/register', (req, res) => {
  const { username, password } = req.body;

  db.run(
    'INSERT INTO usuarios (username, password) VALUES (?, ?)',
    [username, password],
    (err) => {
      if (err) {
        return res.status(400).json({ message: 'Usuário já existe ou erro no registro.' });
      }
      res.json({ message: 'Usuário registrado com sucesso!' });
    }
  );
});

// Login de usuário
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.get(
    'SELECT * FROM usuarios WHERE username = ? AND password = ?',
    [username, password],
    (err, row) => {
      if (err) return res.status(500).json({ message: 'Erro interno no servidor.' });
      if (!row) return res.status(401).json({ message: 'Usuário ou senha incorretos.' });

      res.json({ message: 'Login realizado com sucesso!', usuario: row });
    }
  );
});

// ====================== ROTAS GASTOS ======================

// Listar gastos de um usuário
app.get('/gastos/:usuarioId', (req, res) => {
  const { usuarioId } = req.params;

  db.all('SELECT * FROM gastos WHERE usuario_id = ?', [usuarioId], (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

// Adicionar gasto
app.post('/gastos', (req, res) => {
  const { descricao, valor, data, usuario_id } = req.body;

  db.run(
    'INSERT INTO gastos (descricao, valor, data, usuario_id) VALUES (?, ?, ?, ?)',
    [descricao, valor, data, usuario_id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send('Gasto adicionado com sucesso!');
    }
  );
});

// ====================== SERVIDOR ======================
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
