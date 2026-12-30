import { neon } from "@neondatabase/serverless";

const COLECOES = ["lancamentos", "planos", "oficial"];

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    const sql = neon(process.env.DATABASE_URL);
    if (req.method === "GET") {
      return res.status(200).json(await sql`select colecao, id, dados from registros order by colecao, id`);
    }
    if (req.method === "POST") {
      const linhas = req.body?.linhas;
      const validas = Array.isArray(linhas) && linhas.length <= 2000 && linhas.every(
        (l) => COLECOES.includes(l?.colecao) && typeof l.id === "string" && l.dados && typeof l.dados === "object");
      if (!validas) return res.status(400).json({ erro: "dados inválidos" });
      await sql`insert into registros (colecao, id, dados)
        select colecao, id, dados from jsonb_to_recordset(${JSON.stringify(linhas)}::jsonb)
          as x(colecao text, id text, dados jsonb)
        on conflict (colecao, id) do update set dados = excluded.dados, atualizado = now()`;
      return res.status(200).json({ ok: true });
    }
    if (req.method === "DELETE") {
      const { colecao, id } = req.query;
      await sql`delete from registros where colecao = ${colecao} and id = ${id}`;
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ erro: "método não permitido" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ erro: "falha no banco" });
  }
}
