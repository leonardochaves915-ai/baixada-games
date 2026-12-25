"use client";

import { useEffect, useState } from "react";

export default function Historico() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const salvos = localStorage.getItem("baixada-pedidos");

    if (salvos) {
      setPedidos(JSON.parse(salvos).reverse());
    }
  }, []);

  return (
    <main style={{
      background: "#080808",
      color: "white",
      minHeight: "100vh",
      padding: "40px 6%",
      fontFamily: "Arial, sans-serif"
    }}>
      <a href="/" style={{
        color: "#aaa",
        textDecoration: "none"
      }}>
        ← VOLTAR PARA A LOJA
      </a>

      <h1 style={{ marginTop: 35, color: "#b8ff36" }}>
        HISTÓRICO DE PEDIDOS
      </h1>

      {pedidos.length === 0 ? (
        <p style={{ color: "#aaa", marginTop: 25 }}>
          Nenhum pedido registrado ainda.
        </p>
      ) : (
        pedidos.map((pedido) => (
          <section key={pedido.numero} style={{
            background: "#171717",
            padding: 22,
            marginTop: 20,
            borderRadius: 10
          }}>
            <h2>Pedido #{pedido.numero}</h2>

            <p style={{ color: "#aaa" }}>
              Data: {pedido.data}
            </p>

            {pedido.itens.map((item) => (
              <p key={item.id}>
                {item.title} — {item.quantidade} unidade(s) — {item.price}
              </p>
            ))}

            <h3 style={{ color: "#b8ff36", marginTop: 15 }}>
              Total: R$ {pedido.total.toFixed(2).replace(".", ",")}
            </h3>
          </section>
        ))
      )}
    </main>
  );
}