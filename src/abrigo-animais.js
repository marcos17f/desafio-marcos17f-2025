class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    this.brinquedosValidos = [
      "RATO",
      "BOLA",
      "NOVELO",
      "LASER",
      "OSSINHO",
      "SKATE",
      "CAIXA",
    ];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const pessoa1 = brinquedosPessoa1
        ? brinquedosPessoa1.split(",").map((b) => b.trim().toUpperCase())
        : [];
      const pessoa2 = brinquedosPessoa2
        ? brinquedosPessoa2.split(",").map((b) => b.trim().toUpperCase())
        : [];
      const animais = ordemAnimais
        ? ordemAnimais.split(",").map((a) => a.trim())
        : [];

      // Validar brinquedos duplicados → inválido
      if (new Set(pessoa1).size !== pessoa1.length) {
        return { erro: "Brinquedo inválido" };
      }
      if (new Set(pessoa2).size !== pessoa2.length) {
        return { erro: "Brinquedo inválido" };
      }

      // Validar brinquedos inválidos
      const todosBrinquedos = [...pessoa1, ...pessoa2];
      for (let b of todosBrinquedos) {
        if (!this.brinquedosValidos.includes(b)) {
          return { erro: "Brinquedo inválido" };
        }
      }

      // Validar animais duplicados → inválido
      if (new Set(animais).size !== animais.length) {
        return { erro: "Animal inválido" };
      }

      // Validar animais inexistentes
      for (let a of animais) {
        if (!this.animais[a]) {
          return { erro: "Animal inválido" };
        }
      }

      const lista = [];
      let adotadosPessoa1 = 0;
      let adotadosPessoa2 = 0;

      for (let animal of animais) {
        const dados = this.animais[animal];
        const req = dados.brinquedos;

        const pessoa1Ok = this.checaBrinquedos(pessoa1, req);
        const pessoa2Ok = this.checaBrinquedos(pessoa2, req);

        if (animal === "Loco") {
          const todosBrinquedos = [...new Set([...pessoa1, ...pessoa2])];
          const combinadoOk = req.every((r) => todosBrinquedos.includes(r));

          if ((pessoa1Ok || pessoa2Ok) && animais.length > 1) {
            if (pessoa2Ok && adotadosPessoa2 < 3) {
              lista.push("Loco - pessoa 2");
              adotadosPessoa2++;
            } else if (pessoa1Ok && adotadosPessoa1 < 3) {
              lista.push("Loco - pessoa 1");
              adotadosPessoa1++;
            } else {
              lista.push("Loco - abrigo");
            }
          } else if (combinadoOk && animais.length > 1) {
            if (adotadosPessoa2 < 3) {
              lista.push("Loco - pessoa 2");
              adotadosPessoa2++;
            } else if (adotadosPessoa1 < 3) {
              lista.push("Loco - pessoa 1");
              adotadosPessoa1++;
            } else {
              lista.push("Loco - abrigo");
            }
          } else {
            lista.push("Loco - abrigo");
          }
        } else if (dados.tipo === "gato") {
          if (pessoa1Ok && pessoa2Ok) {
            lista.push(`${animal} - abrigo`);
          } else if (pessoa1Ok && adotadosPessoa1 < 3) {
            lista.push(`${animal} - pessoa 1`);
            adotadosPessoa1++;
          } else if (pessoa2Ok && adotadosPessoa2 < 3) {
            lista.push(`${animal} - pessoa 2`);
            adotadosPessoa2++;
          } else {
            lista.push(`${animal} - abrigo`);
          }
        } else {
          if (pessoa1Ok && adotadosPessoa1 < 3) {
            lista.push(`${animal} - pessoa 1`);
            adotadosPessoa1++;
          } else if (pessoa2Ok && adotadosPessoa2 < 3) {
            lista.push(`${animal} - pessoa 2`);
            adotadosPessoa2++;
          } else {
            lista.push(`${animal} - abrigo`);
          }
        }
      }

      return { lista: lista.sort() };
    } catch (e) {
      return { erro: "Brinquedo inválido" };
    }
  }

  checaBrinquedos(brinquedosPessoa, req) {
    let idx = 0;
    for (let b of brinquedosPessoa) {
      if (b === req[idx]) {
        idx++;
        if (idx === req.length) return true;
      }
    }
    return idx === req.length;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
