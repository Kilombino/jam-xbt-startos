import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.44.1 = JoinMarket-NG 0.44.1, XBT build xbt3 (image tag 0.44.1-xbt3). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.44.1:2',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.44.1-xbt3. Earn stays on: if it was on, it comes back by itself after a restart as soon as you unlock the wallet in Jam (the password is never stored), and only the Stop button turns it off. A maker that fails while the wallet is open is started again after 30 s, then 1, 2, 4, 8 and every 10 minutes. Stop now asks for confirmation, so a stray tap on the phone no longer withdraws your offer. Settings › Show logs works. Jam v2.0.0-beta.4-xbt11. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.44.1-xbt3. Ganar sigue activo: si estaba activo, vuelve solo tras un reinicio en cuanto desbloqueas la cartera en Jam (la contraseña no se guarda nunca), y solo el botón Detener lo apaga. Si el maker falla con la cartera abierta, vuelve a arrancar a los 30 s, luego 1, 2, 4, 8 y cada 10 minutos. Detener pide confirmación, así que un toque sin querer en el móvil ya no retira tu oferta. Ajustes › Ver registros funciona. Jam v2.0.0-beta.4-xbt11. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
