import { games } from "../../data/games";

export default function NovidadesPage() {
  const novidades = games.filter(
    (game) => game.tag === "NOVO" || game.tag === "AGUARDANDO PC"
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
        fontSize: 42,
        marginTop: 35
      }}>
        NOVIDADES
      </h1>

      <p style={{ color: "#aaa", marginBottom: 35 }}>
        Confira os novos jogos e os lançamentos aguardados.
      </p>

      {novidades.length === 0 ? (
        <p style={{ color: "#aaa" }}>
          Ainda não há novidades cadastradas.
        </p>
      ) : (
        <section style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 25
        }}>
          {novidades.map((game) => (
            <article key={game.id} style={{
              background: "#171717",
              padding: 22,
              borderRadius: 14,
              border: "1px solid #333"
            }}>
              <div style={{
                background: game.cover,
                minHeight: 150,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                fontSize: 22,
                fontWeight: "bold",
                padding: 15
              }}>
                {game.title}
              </div>

              <h2 style={{ marginTop: 18 }}>
                {game.title}
              </h2>

              <p style={{ color: "#aaa" }}>
                {game.description}
              </p>

              <p style={{
                color: "#b8ff36",
                fontWeight: "bold"
              }}>
                {game.tag}
              </p>

              <a href={`/jogo/${game.id}`} style={{
                display: "inline-block",
                marginTop: 10,
                color: "#b8ff36",
                textDecoration: "none"
              }}>
                VER JOGO →
              </a>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}