import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.44.1 = JoinMarket-NG 0.44.1, XBT build xbt4 (image tag 0.44.1-xbt4). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.44.1:3',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.44.1-xbt4. The Earn page has a switch, "Resume Earn automatically after a restart" (on by default), usable with Earn stopped or running. On: if Earn is on, it starts again by itself after a restart or an update once you unlock the wallet, and a maker that fails is started again. Off: neither. Stop turns Earn off; your password is never stored. Jam v2.0.0-beta.4-xbt12. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.44.1-xbt4. La página Ganar tiene un interruptor, "Reanudar Earn automáticamente tras un reinicio" (activado por defecto), que se puede usar con Ganar parado o activo. Activado: si Ganar está activo, vuelve a arrancar solo tras un reinicio o una actualización en cuanto desbloqueas la cartera, y si el maker falla se vuelve a arrancar. Desactivado: nada de eso. Detener apaga Ganar; tu contraseña no se guarda nunca. Jam v2.0.0-beta.4-xbt12. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
