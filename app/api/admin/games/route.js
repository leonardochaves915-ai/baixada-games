import { NextResponse } from "next/server";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const file = path.join(process.cwd(), "data", "games.json");

function authorized(request) {
  const expected = process.env.ADMIN_PASSWORD;
  return Boolean(expected && request.cookies.get("baixada_admin")?.value === expected);
}

async function loadGames() {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch {
    return [];
  }
}

export async function GET(request) {
  if (!authorized(request)) return NextResponse.json({ error: "Acesso não autorizado." }, { status: 401 });
  return NextResponse.json(await loadGames());
}

export async function POST(request) {
  if (!authorized(request)) return NextResponse.json({ error: "Acesso não autorizado." }, { status: 401 });
  const body = await request.json();
  if (!body.title?.trim() || !body.price?.trim()) {
    return NextResponse.json({ error: "Informe pelo menos o nome e o preço." }, { status: 400 });
  }
  const games = await loadGames();
  const game = {
    id: Date.now(),
    title: String(body.title).trim(),
    category: String(body.category || "Geral").trim(),
    price: String(body.price).trim(),
    description: String(body.description || "").trim(),
    cover: String(body.cover || "").trim()
  };
  games.push(game);
  await writeFile(file, JSON.stringify(games, null, 2), "utf8");
  return NextResponse.json(game, { status: 201 });
}

export async function PUT(request) {
  if (!authorized(request)) return NextResponse.json({ error: "Acesso não autorizado." }, { status: 401 });
  const body = await request.json();
  const games = await loadGames();
  const index = games.findIndex((game) => game.id === Number(body.id));
  if (index < 0) return NextResponse.json({ error: "Jogo não encontrado." }, { status: 404 });
  games[index] = { ...games[index], title: String(body.title || "").trim(), category: String(body.category || "Geral").trim(), price: String(body.price || "").trim(), description: String(body.description || "").trim(), cover: String(body.cover || "").trim() };
  await writeFile(file, JSON.stringify(games, null, 2), "utf8");
  return NextResponse.json(games[index]);
}

export async function DELETE(request) {
  if (!authorized(request)) return NextResponse.json({ error: "Acesso não autorizado." }, { status: 401 });
  const { id } = await request.json();
  const games = (await loadGames()).filter((game) => game.id !== Number(id));
  await writeFile(file, JSON.stringify(games, null, 2), "utf8");
  return NextResponse.json({ ok: true });
}