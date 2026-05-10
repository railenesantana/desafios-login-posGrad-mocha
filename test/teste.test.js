import { fazerLogin } from "../src/fazerLogin.js";
import assert from "assert";

describe("Testes da função fazerLogin", () => {

  it("1 - Sucesso", () => {
    const resultado = fazerLogin("railene@email.com", "123456");
    assert.strictEqual(resultado, "Login realizado com sucesso");
  });

  it("2 - Credencial expirada", () => {
    const resultado = fazerLogin("leo@email.com", "654321");
    assert.strictEqual(resultado, "Renove suas credenciais");
  });

  it("3 - Usuário não encontrado", () => {
    const resultado = fazerLogin("naoexiste@email.com", "123");
    assert.strictEqual(resultado, "Usuário não encontrado");
  });

  it("4 - Senha incorreta", () => {
    const resultado = fazerLogin("railene@email.com", "senhaerrada");
    assert.strictEqual(resultado, "Senha incorreta");
  });

});