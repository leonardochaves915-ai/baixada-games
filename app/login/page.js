"use client";

import { useState } from "react";
import { supabase } from "../../src/lib/supabase";

export default function Login() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [cadastro, setCadastro] = useState(false);

  async function entrar(event) {
    event.preventDefault();
    setMensagem("Aguarde...");

    if (cadastro) {
      const { error } = await supabase.auth.signUp({
        email,
        password: senha,
        options: {
          data: { nome }
        }
      });

      if (error) {
        setMensagem(error.message);
      } else {
        setMensagem(
          "Cadastro iniciado! Verifique seu e-mail para confirmar a conta, se solicitado."
        );
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: senha
      });

      if (error) {
        setMensagem(error.message);
      } else {
        window.location.href = "/cliente";
      }
    }
  }

  return (
    <main style={{
      background: "#080808",
      color: "white",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
      fontFamily: "Arial, sans-serif"
    }}>
      <form onSubmit={entrar} style={{
        background: "#171717",
        padding: 30,
        borderRadius: 12,
        width: "100%",
        maxWidth: 420
      }}>
        <h1 style={{ color: "#b8ff36", textAlign: "center" }}>
          BAIXADA GAMES
        </h1>

        <h2 style={{ textAlign: "center" }}>
          {cadastro ? "CRIAR CONTA" : "ENTRAR NA CONTA"}
        </h2>

        {cadastro && (
          <input
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            style={estiloCampo}
          />
        )}

        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={estiloCampo}
        />

        <input
          type="password"
          placeholder="Sua senha (mínimo 6 caracteres)"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          minLength={6}
          required
          style={estiloCampo}
        />

        <button type="submit" style={estiloBotao}>
          {cadastro ? "CADASTRAR" : "ENTRAR"}
        </button>

        <p style={{ textAlign: "center", marginTop: 20 }}>
          {cadastro ? "Já possui conta?" : "Ainda não possui conta?"}
        </p>

        <button
          type="button"
          onClick={() => {
            setCadastro(!cadastro);
            setMensagem("");
          }}
          style={{
            ...estiloBotao,
            background: "#333",
            color: "white"
          }}
        >
          {cadastro ? "FAZER LOGIN" : "CRIAR CONTA"}
        </button>

        <p style={{ color: "#b8ff36", marginTop: 20 }}>
          {mensagem}
        </p>

        <a href="/" style={{
          display: "block",
          color: "#aaa",
          textAlign: "center",
          marginTop: 20
        }}>
          Voltar para a loja
        </a>
      </form>
    </main>
  );
}

const estiloCampo = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: 13,
  marginTop: 15,
  background: "#252525",
  color: "white",
  border: "1px solid #444",
  borderRadius: 6
};

const estiloBotao = {
  width: "100%",
  padding: 14,
  marginTop: 15,
  background: "#b8ff36",
  color: "#080808",
  border: 0,
  borderRadius: 7,
  fontWeight: "bold",
  cursor: "pointer"
};