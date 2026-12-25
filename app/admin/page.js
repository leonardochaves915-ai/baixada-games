"use client";

import { useEffect, useState } from "react";

const empty = { title: "", category: "Ação", price: "", description: "", cover: "" };

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [logged, setLogged] = useState(false);
  const [games, setGames] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadGames() {
    const response = await fetch("/api/admin/games");
    if (response.ok) {
      setGames(await response.json());
      setLogged(true);
    } else {
      setLogged(false);
    }
  }

  useEffect(() => { loadGames(); }, []);

  async function login(event) {
    event.preventDefault();
    setBusy(true); setMessage("");
    const response = await fetch("/api/admin/session", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    const data = await response.json();
    if (response.ok) { setPassword(""); await loadGames(); }
    else setMessage(data.error || "Não foi possível entrar.");
    setBusy(false);
  }

  async function save(event) {
    event.preventDefault();
    setBusy(true); setMessage("");
    const response = await fetch("/api/admin/games", {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing ? { ...form, id: editing } : form)
    });
    const data = await response.json();
    if (response.ok) {
      setForm(empty); setEditing(null); await loadGames();
      setMessage("Jogo salvo com sucesso.");
    } else setMessage(data.error || "Erro ao salvar.");
    setBusy(false);
  }

  async function remove(id) {
    if (!confirm("Tem certeza que deseja excluir este jogo?")) return;
    const response = await fetch("/api/admin/games", {
      method: "DELETE", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    if (response.ok) { await loadGames(); setMessage("Jogo excluído."); }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setLogged(false); setGames([]); setMessage("Você saiu do painel.");
  }

  function edit(game) {
    setEditing(game.id);
    setForm({ title: game.title, category: game.category, price: game.price, description: game.description || "", cover: game.cover || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <a className="brand" href="/"><span className="brand-mark">B</span> BAIXADA <b>GAMES</b></a>
        <a className="back-link" href="/">← Voltar à loja</a>
      </header>
      {!logged ? (
        <section className="login-panel">
          <p className="eyebrow">ÁREA RESTRITA</p>
          <h1>Painel administrativo</h1>
          <p className="admin-muted">Entre com a senha de administrador para gerenciar os jogos da loja.</p>
          <form onSubmit={login}>
            <label>Senha de administrador</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Digite sua senha" required />
            <button className="admin-button" disabled={busy}>{busy ? "Entrando..." : "ENTRAR NO PAINEL"}</button>
          </form>
          {message && <p className="admin-message">{message}</p>}
          <p className="security-note">A senha é configurada no arquivo local .env.local. Não compartilhe esse arquivo.</p>
        </section>
      ) : (
        <section className="admin-content">
          <div className="admin-title-row"><div><p className="eyebrow">GERENCIAMENTO DA LOJA</p><h1>Seus jogos</h1></div><button className="logout-button" onClick={logout}>SAIR</button></div>
          <form className="game-form" onSubmit={save}>
            <h2>{editing ? "Editar jogo" : "Cadastrar novo jogo"}</h2>
            <div className="form-grid">
              <label>Nome do jogo *<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></label>
              <label>Categoria<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
              <label>Preço (ex.: 29,90) *<input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required /></label>
              <label>URL da imagem de capa<input value={form.cover} onChange={(e) => setForm({ ...form, cover: e.target.value })} placeholder="https://..." /></label>
              <label className="full-field">Descrição<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows="3" /></label>
            </div>
            <div className="form-actions"><button className="admin-button" disabled={busy}>{busy ? "Salvando..." : editing ? "SALVAR ALTERAÇÕES" : "CADASTRAR JOGO"}</button>{editing && <button type="button" className="cancel-button" onClick={() => { setEditing(null); setForm(empty); }}>CANCELAR</button>}</div>
            {message && <p className="admin-message">{message}</p>}
          </form>
          <div className="admin-list"><h2>Catálogo cadastrado ({games.length})</h2>
            {games.map((game) => <article className="admin-game" key={game.id}><div><strong>{game.title}</strong><p>{game.category} · R$ {game.price}</p></div><div className="admin-actions"><button onClick={() => edit(game)}>EDITAR</button><button onClick={() => remove(game.id)}>EXCLUIR</button></div></article>)}
            {games.length === 0 && <p className="admin-muted">Nenhum jogo cadastrado ainda.</p>}
          </div>
        </section>
      )}
    </main>
  );
}