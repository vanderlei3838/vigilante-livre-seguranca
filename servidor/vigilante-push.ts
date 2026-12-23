// Vigilante Livre — Edge Function "vigilante-push" (Supabase, plano gratuito)
// Publicar: supabase functions deploy vigilante-push
// Segredos: supabase secrets set VAPID_PUBLIC=... VAPID_PRIVATE=... VAPID_SUBJECT=mailto:voce@exemplo.com
// (SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY já vêm do ambiente da função.)
// Recebe {tipo, titulo, corpo, canal, exclude_endpoint} do app de quem
// publicou e manda Web Push para as assinaturas cuja preferência aceita.
import webpush from "npm:web-push@3.6.7";

const VAPID_PUBLIC = Deno.env.get("VAPID_PUBLIC") ?? "";
const VAPID_PRIVATE = Deno.env.get("VAPID_PRIVATE") ?? "";
const VAPID_SUBJECT = Deno.env.get("VAPID_SUBJECT") ?? "mailto:vigilante-livre@example.com";
webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC, VAPID_PRIVATE);

function aceita(pref: string, tipo: string): boolean {
  if (tipo === "sos") return true;
  if (pref === "sos") return false;
  if (tipo === "alerta") return true;
  if (pref === "alertas") return false;
  if (tipo === "mensagem") return true;
  return pref === "tudo"; // audio
}

Deno.serve(async (req) => {
  const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type" };
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { tipo, titulo, corpo, exclude_endpoint } = await req.json();
    if (!["sos", "alerta", "mensagem", "audio"].includes(tipo)) {
      return Response.json({ ok: false, erro: "tipo inválido" }, { status: 400, headers: cors });
    }
    const url = Deno.env.get("SUPABASE_URL")!;
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const r = await fetch(`${url}/rest/v1/vigilante_push_subscriptions?select=endpoint,p256dh,auth,preferencia&limit=1000`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    const subs = await r.json();
    const payload = JSON.stringify({ tipo, titulo: String(titulo || "🚛 Vigilante Livre").slice(0, 90), corpo: String(corpo || "").slice(0, 220), url: "./?v=3" });
    let enviados = 0, mortos = 0;
    await Promise.all((Array.isArray(subs) ? subs : [])
      .filter((s: any) => s.endpoint !== exclude_endpoint && aceita(s.preferencia, tipo))
      .map(async (s: any) => {
        try {
          await webpush.sendNotification(
            { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
            payload,
            { TTL: tipo === "sos" ? 3600 : 900, urgency: tipo === "sos" ? "high" : "normal" },
          );
          enviados++;
        } catch (e: any) {
          if (e?.statusCode === 404 || e?.statusCode === 410) {
            mortos++;
            await fetch(`${url}/rest/v1/vigilante_push_subscriptions?endpoint=eq.${encodeURIComponent(s.endpoint)}`, {
              method: "DELETE", headers: { apikey: key, Authorization: `Bearer ${key}` },
            }).catch(() => {});
          }
        }
      }));
    return Response.json({ ok: true, enviados, mortos }, { headers: cors });
  } catch (e) {
    return Response.json({ ok: false, erro: String(e) }, { status: 500, headers: cors });
  }
});
