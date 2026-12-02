import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.44.1 = JoinMarket-NG 0.44.1, XBT build xbt1 (image tag 0.44.1-xbt1). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.44.1:0',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.44.1-xbt1, on JoinMarket-NG 0.44.1. Safer CoinJoins: makers refuse transactions with a locktime far in the future or a relative locktime, and takers drop makers that declare your own coins or reuse an address. Fidelity bonds are still checked on your own Bitcoin BLAKE2b node. Confirmed CoinJoins now appear in the wallet history. New JoinBlaket icon. Your wallets are kept. Jam v2.0.0-beta.4-xbt10.',
    es_ES:
      'JoinBlaket 0.44.1-xbt1, sobre JoinMarket-NG 0.44.1. CoinJoins más seguros: los makers rechazan transacciones con un locktime muy en el futuro o con locktime relativo, y el taker descarta makers que declaran monedas tuyas o repiten dirección. Los bonos de fidelidad se siguen comprobando en tu propio nodo Bitcoin BLAKE2b. Los CoinJoins confirmados aparecen ahora en el historial de la cartera. Nuevo icono de JoinBlaket. Tus carteras se conservan. Jam v2.0.0-beta.4-xbt10.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
