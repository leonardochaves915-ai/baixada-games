
"use client";

import { useEffect, useState } from "react";

export default function Carrinho({ game }) {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const salvos = localStorage.getItem("baixada-carrinho");
    if (salvos) {
      setItens(JSON.parse(salvos));
    }
  }, []);

  function salvar(novosItens) {
    setItens(novosItens);
    localStorage.setItem("baixada-carrinho", JSON.stringify(novosItens));
  }

  function adicionar() {
    const existente = itens.find((item) => item.id === game.id);

    if (existente) {
      salvar(itens.map((item) =>
        item.id === game.id
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      ));
    } else {
      salvar([...itens, { ...game, quantidade: 1 }]);
    }

    alert("Jogo adicionado ao carrinho!");
  }

  function remover(id) {
    salvar(itens.filter((item) => item.id !== id));
  }

  const total = itens.reduce((soma, item) => {
    const valor = Number(
      item.price.replace("R$", "").replace(/\./g, "").replace(",", ".").trim()
    );
    return soma + valor * item.quantidade;
  }, 0);

  return (
    <section style={{ marginTop: 30 }}>
      {game && (
        <button onClick={adicionar} style={{
          background: "#b8ff36",
          color: "#080808",
          border: 0,
          padding: "17px 30px",
          borderRadius: 8,
          fontWeight: "bold",
          cursor: "pointer"
        }}>
          ADICIONAR AO CARRINHO
        </button>
      )}

      <div style={{
        marginTop: 30,
        padding: 20,
        background: "#151515",
        borderRadius: 12
      }}>
        <h2>🛒 Meu carrinho ({itens.length})</h2>

        {itens.length === 0 ? (
          <p>Seu carrinho está vazio.</p>
        ) : (
          <>
            {itens.map((item) => (
              <div key={item.id} style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 15,
                padding: "15px 0",
                borderBottom: "1px solid #333"
              }}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.price} × {item.quantidade}</p>
                </div>
                <button onClick={() => remover(item.id)}>
                  Remover
                </button>
              </div>
            ))}

            <h3>
              Total: R$ {total.toFixed(2).replace(".", ",")}
            </h3>
          </>
        )}
      </div>
    </section>
  );
}
