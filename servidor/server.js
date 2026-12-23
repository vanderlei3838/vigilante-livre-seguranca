// Estrada Livre — servidor próprio de tempo real (código aberto MIT)
// Alternativa independente ao Supabase Realtime usado no app publicado.
// Uso: npm install && node server.js   (porta 8080 ou $PORT)
// Protocolo: WebSocket JSON {canal, evento, dados} — retransmite pra
// todos os outros aparelhos no mesmo canal. Sem banco: sem histórico.
const { WebSocketServer } = require("ws");
const port = process.env.PORT || 8080;
const wss = new WebSocketServer({ port });
const canais = new Map(); // canal -> Set<ws>
wss.on("connection", (ws) => {
  ws.canais = new Set();
  ws.on("message", (raw) => {
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m.canal || typeof m.canal !== "string") return;
    if (m.evento === "entrar") {
      if (!canais.has(m.canal)) canais.set(m.canal, new Set());
      canais.get(m.canal).add(ws); ws.canais.add(m.canal); return;
    }
    const turma = canais.get(m.canal) || new Set();
    for (const outro of turma) if (outro !== ws && outro.readyState === 1) outro.send(raw);
  });
  ws.on("close", () => ws.canais.forEach((c) => canais.get(c)?.delete(ws)));
});
console.log("Estrada Livre servidor ouvindo na porta", port);
