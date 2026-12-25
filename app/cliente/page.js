"use client";

import { useEffect, useState } from "react";

export default function AreaCliente() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    setNome(localStorage.getItem("baixada-cliente-nome") || "");
    setEmail(localStorage.getItem("baixada-cliente-email") || "");

    const salvos = localStorage.getItem("baixada-pedidos");
    if (salvos) {
      setPedidos(JSON.parse(salvos).reverse());
    }
  }, []);

  function salvarPerfil() {
    localStorage.setItem("baixada-cliente-nome", nome);
    localStorage.setItem("baixada-cliente-email", email);
    alert("Perfil salvo com sucesso!");
  }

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

      <h1 style={{ color: "#b8ff36", marginTop: 35 }}>
        MINHA CONTA
      </h1>

      <section style={{
        background: "#171717",
        padding: 25,
        borderRadius: 10,
        marginTop: 25,
        maxWidth: 550
      }}>
        <h2>MEU PERFIL</h2>

        <label>Nome</label>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
          style={estiloCampo}
        />

        <label>E-mail</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Digite seu e-mail"
          style={estiloCampo}
        />

        <button onClick={salvarPerfil} style={estiloBotao}>
          SALVAR PERFIL
        </button>
      </section>

      <h2 style={{ marginTop: 40 }}>MEUS PEDIDOS</h2>

      {pedidos.length === 0 ? (
        <p style={{ color: "#aaa" }}>Você ainda não possui pedidos.</p>
      ) : (
        pedidos.map((pedido) => (
          <section key={pedido.numero} style={{
            background: "#171717",
            padding: 20,
            marginTop: 15,
            borderRadius: 10
          }}>
            <strong>Pedido #{pedido.numero}</strong>
            <p style={{ color: "#aaa" }}>{pedido.data}</p>
            <p>{pedido.itens.map((item) =>
              `${item.title} (${item.quantidade}x)`
            ).join(", ")}</p>
            <strong style={{ color: "#b8ff36" }}>
              Total: R$ {pedido.total.toFixed(2).replace(".", ",")}
            </strong>
          </section>
        ))
      )}
    </main>
  );
}

const estiloCampo = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: 12,
  marginTop: 8,
  marginBottom: 18,
  background: "#252525",
  color: "white",
  border: "1px solid #444",
  borderRadius: 6
};

const estiloBotao = {
  background: "#b8ff36",
  color: "#080808",
  padding: "14px 22px",
  border: 0,
  borderRadius: 7,
  fontWeight: "bold",
  cursor: "pointer"
};