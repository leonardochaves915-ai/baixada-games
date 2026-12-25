 "use client";

import { useEffect, useMemo, useState } from "react";
import { games } from "../data/games";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [cartCount, setCartCount] = useState(0);


useEffect(() => {
  const atualizarCarrinho = () => {
    const salvos = localStorage.getItem("baixada-carrinho");
    const itens = salvos ? JSON.parse(salvos) : [];
    const quantidade = itens.reduce(
      (total, item) => total + item.quantidade,
      0
    );
    setCartCount(quantidade);
  };

  atualizarCarrinho();

  window.addEventListener("storage", atualizarCarrinho);
  window.addEventListener("carrinhoAtualizado", atualizarCarrinho);

  return () => {
    window.removeEventListener("storage", atualizarCarrinho);
    window.removeEventListener("carrinhoAtualizado", atualizarCarrinho);
  };
}, []);
  const categories = ["Todos", ...new Set(games.map((game) => game.category))];

  const filteredGames = useMemo(() => games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "Todos" || game.category === category;
    return matchesSearch && matchesCategory;
  }), [search, category]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">B</span> BAIXADA <b>GAMES</b></a>
       <nav>
  <a href="#catalogo">Loja</a>
  <a href="#sobre">Sobre</a>
  <a href="/novidades">Novidades</a>
  <a href="/downloads">Meus Downloads</a>
  <a href="/carrinho">
    🛒 MEU CARRINHO ({cartCount})
  </a>
</nav>
        <span className="status">LOJA EM CONFIGURAÇÃO</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">SEU PRÓXIMO JOGO COMEÇA AQUI</p>
          <h1>O universo gamer<br/><span>em um só lugar.</span></h1>
          <p className="hero-text">Descubra jogos para PC, conheça novidades e monte sua coleção na BAIXADA GAMES.</p>
          <a className="primary-button" href="#catalogo">EXPLORAR JOGOS <span>↗</span></a>
        </div>
        <div className="hero-art" aria-label="Arte abstrata gamer">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="hero-symbol">BG</div><div className="hero-caption">PC GAMING STORE</div>
        </div>
      </section>

      <section className="catalog" id="catalogo">
        <div className="section-heading">
          <div><p className="eyebrow">ESCOLHA SUA PRÓXIMA AVENTURA</p><h2>Jogos em destaque</h2></div>
          <span className="game-count">{filteredGames.length} JOGOS</span>
        </div>
        <div className="filters">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar jogo..." aria-label="Buscar jogo"/>
          <div className="category-list">
            {categories.map((item) => <button key={item} className={category === item ? "category active" : "category"} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>
        <div className="game-grid">
          {filteredGames.map((game) => (
            <article className="game-card" key={game.id}>
             <div
  className="game-cover"
  style={{
    background: game.cover,
    backgroundImage: game.id === 1
  ? "url('/capas/corrida-urbana.png')"
  : game.id === 2
    ? "url('/capas/aventura-selvagem.png')"
    : game.id === 3
      ? "url('/capas/batalha-de-arena.png')"
      : game.id === 4
        ? "url('/capas/misterio-da-cidade.png')"
        : game.id === 5
          ? "url('/capas/gta-6.jpg')"
          : undefined,
    backgroundSize: "cover",
    backgroundPosition: "center"
  }}
>
                <span className="cover-logo">BG<span>.</span></span>
                {game.tag && <span className="tag">{game.tag}</span>}
                <span className="cover-category">{game.category}</span>
              </div>
              <div className="game-info">
                <div><h3>{game.title}</h3><p>{game.description}</p></div>
                <a href={`/jogo/${game.id}`} className="category">VER JOGO</a>
              </div>
            </article>
          ))}
          {filteredGames.length === 0 && <p className="empty">Nenhum jogo encontrado. Tente outra busca.</p>}
        </div>
      </section>

      <section className="notice" id="sobre">
        <div><p className="eyebrow">BAIXADA GAMES</p><h2>Uma loja feita para quem ama jogar.</h2></div>
        <p>Esta é a primeira versão visual da loja. Cadastro de produtos, contas de clientes, pagamentos e entrega de arquivos serão conectados nas próximas etapas.</p>
      </section>
      <footer><span>© 2026 BAIXADA GAMES</span><span>LOJA DE JOGOS PARA PC</span></footer>
    </main>
  );
}