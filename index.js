const express = require('express');
const app = express();
app.use(express.json());

// Definindo uma rota
app.get('/', (req, res) => {
  res.send('Bem vindo(a) ao API de Usuários!');
});

const users = [
  { id: 1, nome: 'Aysha'},
  { id: 2, nome: 'João' },
  { id: 3, nome: 'Maria' }
];

app.get("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (user) {
    res.json(user);
  } else {
    res.status(404).send("Usuário não encontrado");
  }
});


app.listen(3000, () => {
  console.log('Servidor iniciado na porta 3000');
});
