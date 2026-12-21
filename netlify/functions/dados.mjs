import { getStore } from "@netlify/blobs";

export default async (req) => {
  const store = getStore("meus-pets");

  if (req.method === "GET") {
    const dados = await store.get("dados", { type: "json" });
    return new Response(JSON.stringify(dados || null), {
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
    });
  }

  if (req.method === "PUT") {
    const body = await req.json();
    if (!body || !Array.isArray(body.pets) || !Array.isArray(body.eventos)) {
      return new Response("Dados inválidos", { status: 400 });
    }
    await store.setJSON("dados", body);
    return new Response("ok");
  }

  return new Response("Método não permitido", { status: 405 });
};

export const config = { path: "/api/dados" };
