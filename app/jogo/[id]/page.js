
import { games } from "../../../data/games";
import Carrinho from "../../components/Carrinho";

const capas = {
  1: "/capas/corrida-urbana.png",
  2: "/capas/aventura-selvagem.png",
  3: "/capas/batalha-de-arena.png",
  4: "/capas/misterio-da-cidade.png",
  5: "/capas/gta-6.jpg",
};
export default async function JogoPage({ params }) {
  const { id } = await params;
  const game = games.find((item) => String(item.id) === String(id));

  if (!game) {
    return (
      <main style={{ background: "#080808", color: "white", padding: 40 }}>
        <h1>Jogo não encontrado</h1>
        <a href="/">Voltar para a loja</a>
      </main>
    );
  }

  const disponivel = game.disponivel !== false;

  return (
    <main style={{
      background: "#080808",
      color: "white",
      minHeight: "100vh",
      padding: "30px 6%",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{ marginBottom: 35 }}>
        <a href="/" style={{ color: "#aaa", textDecoration: "none" }}>
          ← VOLTAR PARA BAIXADA GAMES
        </a>
      </header>

      <section style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.3fr) minmax(280px, 1fr)",
        gap: 40,
        alignItems: "center"
      }}>
        {capas[game.id] ? (
          <img
            src={capas[game.id]}
            alt={game.title}
            style={{
              width: "100%",
              borderRadius: 16,
              objectFit: "cover",
              maxHeight: 580,
              boxShadow: "0 15px 50px #000"
            }}
          />
        ) : (
          <div style={{
            width: "100%",
            minHeight: 300,
            borderRadius: 16,
            background: game.cover,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontSize: 30,
            fontWeight: "bold"
          }}>
            {game.title}
          </div>
        )}

        <div>
          <p style={{ color: "#aaa", letterSpacing: 3 }}>
            BAIXADA GAMES • JOGO PARA PC
          </p>

          <h1 style={{ fontSize: 42, margin: "20px 0" }}>
            {game.title}
          </h1>

          <p style={{ color: "#bbb", lineHeight: 1.8 }}>
            {game.description}
          </p>

          <p style={{ color: "#aaa", marginTop: 25 }}>
            Categoria: {game.category}
          </p>

          <h2 style={{ fontSize: 34, color: "#b8ff36", marginTop: 25 }}>
            {game.price}
          </h2>

          {disponivel ? (
            <Carrinho game={game} />
          ) : (
            <div style={{
              background: "#392b12",
              color: "#ffd36a",
              padding: 16,
              borderRadius: 8,
              marginTop: 20,
              fontWeight: "bold"
            }}>
              AGUARDANDO VERSÃO PARA PC
              <p style={{ fontWeight: "normal", marginTop: 8 }}>
                Compra indisponível no momento.
              </p>
            </div>
          )}

          <p style={{ color: "#777", marginTop: 20 }}>
            Compra online e entrega digital serão ativadas em breve.
          </p>
        </div>
      </section>
    </main>
  );
}