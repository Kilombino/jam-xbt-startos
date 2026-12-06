import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.44.1 = JoinMarket-NG 0.44.1, XBT build xbt5 (image tag 0.44.1-xbt5). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.44.1:4',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.44.1-xbt5. The Earn page has a new switch, "Allow combining jar 0 (Apricot) deposits in one CoinJoin", off by default. On, your offer can use all of Apricot instead of only its largest deposit, but a large CoinJoin may combine several of your deposits and show they have the same owner; moving deposits to other jars with CoinJoins first is safer. Off, the page shows how much the jar 0 rule keeps out of your offer. A change made while Earn runs applies the next time Earn starts. Jam v2.0.0-beta.4-xbt13. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.44.1-xbt5. La página Ganar tiene un interruptor nuevo, "Permitir juntar depósitos del bote 0 (Apricot) en un CoinJoin", desactivado por defecto. Activado, tu oferta puede usar todo Apricot en vez de solo su depósito más grande, pero un CoinJoin grande puede juntar varios de tus depósitos y mostrar que son del mismo dueño; es más seguro pasar antes los depósitos a otros botes con CoinJoins. Desactivado, la página muestra cuánto deja fuera de tu oferta la regla del bote 0. Un cambio hecho con Ganar activo se aplica la próxima vez que arranque. Jam v2.0.0-beta.4-xbt13. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
