const usuarios = [
  {
    id: 1,
    nome: "Railene",
    email: "railene@email.com",
    senha: "123456",
    expirado: false
  },
  {
    id: 2,
    nome: "Leonardo",
    email: "leo@email.com",
    senha: "654321",
    expirado: true
  }
];

export function fazerLogin(email, senha) {
  const usuario = usuarios.find(u => u.email === email);

  if (!usuario) return "Usuário não encontrado";
  if (usuario.expirado) return "Renove suas credenciais";
  if (usuario.senha !== senha) return "Senha incorreta";

  return "Login realizado com sucesso";
}