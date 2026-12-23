const pool = require('../database');

async function buscarPorEmail(email) {
  const query = 'SELECT * FROM usuarios WHERE email = $1';
  const result = await pool.query(query, [email]);
  return result.rows[0] || null;
}

async function buscarPorEmailESenha(email, senha) {
  const query = 'SELECT * FROM usuarios WHERE email = $1 AND senha = $2';
  const result = await pool.query(query, [email, senha]);
  return result.rows[0] || null;
}

async function criarUsuario(email, senha) {
  const query = `
    INSERT INTO usuarios (email, senha)
    VALUES ($1, $2)
    RETURNING id, email
  `;
  const result = await pool.query(query, [email, senha]);
  return result.rows[0] || null;
}

module.exports = {
  buscarPorEmail,
  buscarPorEmailESenha,
  criarUsuario,
};