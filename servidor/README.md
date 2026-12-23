# Servidor do Vigilante Livre

O app usa Supabase Realtime (plano gratuito) para mensagens, áudios e alertas
em tempo real entre quem estiver online no mesmo canal. Sem histórico no servidor.

- `server.js` — servidor próprio Node + WebSocket (MIT), para rodar independente.
- `push.sql` — tabela de assinaturas Web Push (`vigilante_push_subscriptions`).
  Rode no SQL Editor do Supabase para ligar o push com o app fechado.
- `vigilante-push.ts` — Edge Function de envio push; publique com os segredos
  VAPID no painel do Supabase. Sem ela, o aviso vale com o app aberto/em
  segundo plano — o app avisa isso honestamente na tela de alertas.
