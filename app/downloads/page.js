"use client";

import { useEffect, useState } from "react";

export default function DownloadsPage() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const salvos = JSON.parse(
      localStorage.getItem("baixada-pedidos") || "[]"
    );

    setPedidos(salvos);
  }, []);

  const jogosComprados = pedidos.flatMap((pedido) =>
    pedido.itens || []
  );

  return (
    <main style={{
      background: "#080808",
      color: "white",
      minHeight: "100vh",
      padding: "40px 6%",
      fontFamily: "Arial, sans-serif"
    }}>
      <a href="/" style={{
        color: "#b8ff36",
        textDecoration: "none"
      }}>
        ← VOLTAR PARA BAIXADA GAMES
      </a>

      <h1 style={{
        fontSize: 38,
        marginTop: 35
      }}>
        MEUS DOWNLOADS
      </h1>

      <p style={{ color: "#aaa" }}>
        Aqui ficam os jogos registrados nos seus pedidos.
      </p>

      {jogosComprados.length === 0 ? (
        <div style={{
          background: "#171717",
          padding: 25,
          borderRadius: 12,
          marginTop: 30
        }}>
          <h2>Nenhum jogo disponível</h2>
          <p style={{ color: "#aaa" }}>
            Seus jogos aparecerão aqui quando houver pedidos registrados.
          </p>
          <a href="/" style={{ color: "#b8ff36" }}>
            Ir para a loja
          </a>
        </div>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 20,
          marginTop: 30
        }}>
          {jogosComprados.map((game, index) => (
            <article key={`${game.id}-${index}`} style={{
              background: "#171717",
              padding: 22,
              borderRadius: 12,
              border: "1px solid #333"
            }}>
              <h2>{game.title}</h2>

              <p style={{ color: "#aaa" }}>
                Categoria: {game.category}
              </p>

              <p style={{
                color: "#b8ff36",
                fontWeight: "bold"
              }}>
                PEDIDO REGISTRADO
              </p>

              <p style={{ color: "#999", fontSize: 13 }}>
                O download será liberado após a confirmação do pagamento
                e disponibilização dos arquivos.
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}