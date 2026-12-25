
"use client";

import { useEffect, useState } from "react";

export default function PaginaCarrinho() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const salvos = localStorage.getItem("baixada-carrinho");
    if (salvos) {
      setItens(JSON.parse(salvos));
    }
  }, []);
  
  function finalizarCompra() {
  if (itens.length === 0) return;

  const pedidosSalvos = JSON.parse(
    localStorage.getItem("baixada-pedidos") || "[]"
  );

  const totalPedido = itens.reduce((soma, item) => {
    const valor = Number(
      item.price.replace("R$", "").replace(/\./g, "").replace(",", ".").trim()
    );
    return soma + valor * item.quantidade;
  }, 0);

  const novoPedido = {
    numero: Date.now(),
    data: new Date().toLocaleString("pt-BR"),
    itens: itens,
    total: totalPedido
  };

  localStorage.setItem(
    "baixada-pedidos",
    JSON.stringify([...pedidosSalvos, novoPedido])
  );

  window.location.href = "/pedido";
}

  function salvar(novosItens) {
    setItens(novosItens);
    localStorage.setItem("baixada-carrinho", JSON.stringify(novosItens));
    window.dispatchEvent(new Event("carrinhoAtualizado"));
  }

  function alterarQuantidade(id, mudanca) {
    const novosItens = itens
      .map((item) => {
        if (item.id === id) {
          return {
            ...item,
            quantidade: item.quantidade + mudanca
          };
        }
        return item;
      })
      .filter((item) => item.quantidade > 0);

    salvar(novosItens);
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
    <main style={{
      background: "#080808",
      color: "white",
      minHeight: "100vh",
      padding: "40px 6%",
      fontFamily: "Arial, sans-serif"
    }}>
      <a href="/" style={{ color: "#aaa", textDecoration: "none" }}>
        ← VOLTAR PARA A LOJA
      </a>

      <h1 style={{ marginTop: 35 }}>🛒 MEU CARRINHO</h1>

      {itens.length === 0 ? (
        <p style={{ color: "#aaa", marginTop: 25 }}>
          Seu carrinho está vazio.
        </p>
      ) : (
        <>
          {itens.map((item) => (
            <div key={item.id} style={{
              background: "#171717",
              padding: 20,
              marginTop: 15,
              borderRadius: 10,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 15,
              flexWrap: "wrap"
            }}>
              <div>
                <h2>{item.title}</h2>
                <p>{item.price}</p>
              </div>

              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 12
              }}>
                <button
                  onClick={() => alterarQuantidade(item.id, -1)}
                  style={estiloBotao}
                >
                  −
                </button>

                <strong>{item.quantidade}</strong>

                <button
                  onClick={() => alterarQuantidade(item.id, 1)}
                  style={estiloBotao}
                >
                  +
                </button>
              </div>

              <button
                onClick={() => remover(item.id)}
                style={{
                  ...estiloBotao,
                  background: "#7d2020"
                }}
              >
                REMOVER
              </button>
            </div>
          ))}

          <h2 style={{ color: "#b8ff36", marginTop: 30 }}>
            TOTAL: R$ {total.toFixed(2).replace(".", ",")}
          </h2>

          <button
  onClick={finalizarCompra}
  style={{
    background: "#b8ff36",
    color: "#080808",
    padding: "16px 30px",
    border: 0,
    borderRadius: 8,
    fontWeight: "bold",
    marginTop: 20,
    cursor: "pointer"
  }}
>
  FINALIZAR COMPRA
</button>
        </>
      )}
    </main>
  );
}

const estiloBotao = {
  background: "#333",
  color: "white",
  border: 0,
  padding: "12px 18px",
  borderRadius: 6,
  cursor: "pointer",
  fontSize: 18
};
