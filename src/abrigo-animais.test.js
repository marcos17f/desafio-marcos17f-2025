import { AbrigoAnimais } from "./abrigo-animais.js";

describe("AbrigoAnimais", () => {
  test("Exemplo válido (Rex vai para pessoa 1, Fofo fica no abrigo)", () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas(
      "RATO,BOLA",
      "RATO,NOVELO",
      "Rex,Fofo"
    );
    expect(resultado).toEqual({ lista: ["Fofo - abrigo", "Rex - pessoa 1"] });
  });

  test("Exemplo inválido (animal inexistente)", () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas("CAIXA,RATO", "RATO,BOLA", "Lulu");
    expect(resultado).toEqual({ erro: "Animal inválido" });
  });

  test("Erro de brinquedo inválido", () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas("XADREZ,RATO", "BOLA", "Rex");
    expect(resultado).toEqual({ erro: "Brinquedo inválido" });
  });

  test("Erro de brinquedo duplicado", () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas("RATO,RATO,BOLA", "LASER", "Mimi");
    expect(resultado).toEqual({ erro: "Brinquedo inválido" });
  });

  test("Erro de animal duplicado", () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas(
      "BOLA,LASER",
      "BOLA,LASER",
      "Mimi,Mimi"
    );
    expect(resultado).toEqual({ erro: "Animal inválido" });
  });

  test("Gatos não podem ser adotados por duas pessoas ao mesmo tempo (fica no abrigo)", () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas(
      "BOLA,LASER",
      "BOLA,LASER",
      "Mimi"
    );
    expect(resultado).toEqual({ lista: ["Mimi - abrigo"] });
  });

  test("Pessoa só pode levar no máximo 3 animais", () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas(
      "RATO,BOLA,NOVELO,LASER",
      "RATO,BOLA,NOVELO,LASER",
      "Rex,Bola,Bebe,Mimi,Fofo,Zero"
    );
    const adotados = resultado.lista.filter((x) =>
      x.endsWith("pessoa 1")
    ).length;
    expect(adotados).toBeLessThanOrEqual(3);
  });

  test("Loco não liga para ordem mas precisa de companhia", () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas("SKATE", "RATO,BOLA", "Loco,Rex");
    expect(resultado.lista).toContain("Rex - pessoa 2");
    expect(resultado.lista).toContain("Loco - pessoa 2");
  });
});
