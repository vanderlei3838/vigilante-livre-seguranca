# Vigilante Livre — Rádio da Segurança 🛡️

Aplicativo **gratuito e de código aberto (MIT)** para vigilantes e seguranças do Brasil.

**Usar agora:** https://vanderlei3838.github.io/vigilante-livre-seguranca/?v=1

## O que tem
- Canais por função e região: Geral Brasil, Vigilante Patrimonial, Segurança,
  Escolta, Portaria, SP/Avaré e região, regiões do Brasil e Socorro
- Botão de falar (push-to-talk, até 30s) e texto em tempo real entre quem
  estiver online no mesmo canal (Supabase Realtime, plano gratuito)
- Mensagens rápidas do plantão, apagar a própria mensagem com botão grande
- Alertas do posto/região, SOS com localização e WhatsApp (190/193/192)
- Ronda com checklist, ocorrência do plantão, diário de plantão, intervalo
- Pontos de apoio/mapa, perfil com apelido/função/cidade-turno
- Alertas no celular com preferência e teste de som
- Botão baixar/instalar (PWA, fora da Play Store)

## Honestidade
- **Código aberto não é offline:** o código é livre para ver, usar e melhorar,
  mas falar com outro vigilante precisa de internet, igual WhatsApp.
- Sem histórico no servidor: só recebe quem estiver online no canal na hora.
- Sem cadastro e sem senha: o apelido é livre — confira quem está falando e
  nunca exponha dado sigiloso do cliente/posto.
- Push com o app totalmente fechado: código pronto em `servidor/`
  (`push.sql` + `vigilante-push.ts`); liga ao publicar tabela/função no Supabase.
- SOS do app não substitui 190, 193 e 192.

## Rodar local
Sirva esta pasta com qualquer servidor estático, por exemplo:
`python3 -m http.server 8000` e abra `http://localhost:8000`.

Licença MIT — veja `LICENSE`. Feito por Vanderlei (Vanderlei Apps), Avaré/SP.
