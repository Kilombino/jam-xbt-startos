import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.45.0 = JoinMarket-NG 0.45.0, XBT build xbt5 (image tag 0.45.0-xbt5). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.45.0:4',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.45.0-xbt5. New in Earn: "Use all jars together" (off by default). On, one CoinJoin can take coins from several of your jars, so your offer becomes what all your jars add up to instead of your biggest jar; it links your own coins of different jars publicly (takers are not affected) and applies when Earn starts again. Fidelity bonds and frozen coins are never used. New in Send: "Combine coins from several jars" now also works for CoinJoins (your inputs get linked, the CoinJoin output keeps its privacy). Jam v2.0.0-beta.4-xbt18. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.45.0-xbt5. Nuevo en Ganar: «Usar todos los botes juntos» (desactivado por defecto). Activado, un CoinJoin puede tomar monedas de varios de tus botes, así que tu oferta pasa a ser lo que suman todos tus botes en vez de tu bote más grande; enlaza públicamente tus propias monedas de distintos botes (a los takers no les afecta) y se aplica al reiniciar Ganar. Nunca usa bonos de fidelidad ni monedas congeladas. Nuevo en Enviar: «Juntar monedas de varios botes» ya sirve también para CoinJoins (tus entradas quedan enlazadas, la salida del CoinJoin conserva su privacidad). Jam v2.0.0-beta.4-xbt18. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
