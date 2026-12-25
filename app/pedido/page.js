"use client";

import { useEffect, useState } from "react";

export default function PaginaPedido() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const salvos = localStorage.getItem("baixada-carrinho");
    if (salvos) {
      setItens(JSON.parse(salvos));
    }
  }, []);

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
      padding: "50px 6%",
      fontFamily: "Arial, sans-serif"
    }}>
      <h1 style={{ color: "#b8ff36" }}>
        PEDIDO RECEBIDO!
      </h1>

      <p style={{ color: "#aaa", marginTop: 15 }}>
        Seu pedido foi preparado com sucesso.
      </p>

      <h2 style={{ marginTop: 35 }}>RESUMO DO PEDIDO</h2>

      {itens.length === 0 ? (
        <p>Não há jogos no pedido.</p>
      ) : (
        itens.map((item) => (
          <div key={item.id} style={{
            background: "#171717",
            padding: 18,
            marginTop: 12,
            borderRadius: 8
          }}>
            <strong>{item.title}</strong>
            <p>{item.quantidade} unidade(s) — {item.price}</p>
          </div>
        ))
      )}

      <h2 style={{ color: "#b8ff36", marginTop: 30 }}>
        TOTAL: R$ {total.toFixed(2).replace(".", ",")}
      </h2>

      <p style={{ color: "#aaa", marginTop: 25 }}>
        Esta é uma simulação. Nenhum pagamento foi realizado.
      </p>

      <a href="/" style={{
        display: "inline-block",
        background: "#b8ff36",
        color: "#080808",
        padding: "15px 25px",
        borderRadius: 8,
        textDecoration: "none",
        fontWeight: "bold",
        marginTop: 20
      }}>
        VOLTAR PARA A LOJA
      </a>
    </main>
  );
}