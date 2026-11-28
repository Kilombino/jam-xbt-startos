import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.43.0 = JoinMarket-NG 0.43.0, XBT build xbt10 (image tag 0.43.0-xbt10). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.43.0:10',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.43.0-xbt10. The orderbook now shows the largest CoinJoin 1, 2 and 3 makers with a fidelity bond can fill right now: in a CoinJoin each maker has to cover the whole amount alone, so liquidity does not add up across makers. When you send with CoinJoin, Jam warns before an amount bigger than the chosen number of makers can cover, says what fits now and suggests how to split it into several CoinJoins or use the scheduler. It is only a warning; you can still send. From 0.43.0-xbt9: three directories by default. Your wallets are kept. Jam v2.0.0-beta.4-xbt9.',
    es_ES:
      'JoinBlaket 0.43.0-xbt10. El libro de órdenes muestra ahora el CoinJoin máximo que pueden cubrir ahora mismo 1, 2 y 3 makers con bono de fidelidad: en un CoinJoin cada maker tiene que cubrir él solo todo el importe, así que la liquidez de varios makers no se suma. Al enviar con CoinJoin, Jam avisa antes de un importe mayor del que pueden cubrir los makers elegidos, dice cuánto cabe ahora y sugiere cómo repartirlo en varios CoinJoins o usar el programador. Es solo un aviso: puedes enviar igualmente. De la 0.43.0-xbt9: tres directorios por defecto. Tus carteras se conservan. Jam v2.0.0-beta.4-xbt9.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
