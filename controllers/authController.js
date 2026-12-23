const usuarioModel = require('../models/usuarioModel');

function renderLogin(req, res) {
  res.render('index');
}

function renderRegister(req, res) {
  res.render('register');
}

async function login(req, res) {
  try {
    const { email, senha } = req.body;
    const senhaHash=await bcypt.compare()
    const usuario = await usuarioModel.buscarPorEmailESenha(email, senha);

    if (usuario) {
      return res.send(`
        <script>
          alert("registro feito com sucesso. A pag inicial eu faço dps tmj");
          window.location.href = '/';
        </script>
      `);
    }

    return res.send(`
      <script>
        alert("Email ou senha incorreto.");
        window.location.href = '/';
      </script>
    `);
  } catch (err) {
    console.error(err);
    return res.status(500).send('Erro interno no servidor.');
  }
}

async function register(req, res) {
  try {
    const { email, senha1, senha2 } = req.body;

    const jaExiste = await usuarioModel.buscarPorEmail(email);
    if (jaExiste) {
      return res.send(`
        <script>
          alert("Esse email já possui uma conta cadastrada");
          window.location.href = '/register';
        </script>
      `);
    }

    if (senha1 !== senha2) {
      return res.send(`
        <script>
          alert("as senhas não coincidem");
          window.location.href = '/register';
        </script>
      `);
    }

    const criado = await usuarioModel.criarUsuario(email, senha1);
    if (criado) {
      return res.send(`
        <script>
          alert("conta criada com sucesso!");
          window.location.href = '/';
        </script>
      `);
    }

    return res.send(`
      <script>
        alert("não foi possível criar uma conta");
        window.location.href = '/register';
      </script>
    `);
  } catch (err) {
    console.error(err);
    return res.status(500).send('Erro interno no servidor.');
  }
}

module.exports = {
 renderLogin,
  renderRegister,
  login,
  register,
};