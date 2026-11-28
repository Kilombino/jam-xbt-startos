import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.43.0 = JoinMarket-NG 0.43.0, XBT build xbt11 (image tag 0.43.0-xbt11). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.43.0:11',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.43.0-xbt11. Send: the CoinJoin size warning no longer disappears when the first orderbook request fails (it retries and refreshes the orderbook). With fewer makers with a fidelity bond than collaborators, it says the CoinJoin will use at most those makers and checks the amount against them. Telegram: after start, the orderbook watcher and the maker say how many directories they reached (Connected: X/N), with a warning when not all. From 0.43.0-xbt10: the orderbook shows the largest CoinJoin 1, 2 and 3 makers can fill. Your wallets are kept. Jam v2.0.0-beta.4-xbt10.',
    es_ES:
      'JoinBlaket 0.43.0-xbt11. Enviar: el aviso del tamaño del CoinJoin ya no desaparece cuando falla la primera petición del libro de órdenes (reintenta y lo actualiza). Si hay menos makers con bono de fidelidad que colaboradores elegidos, dice que el CoinJoin se hará como mucho con esos makers y comprueba el importe con ellos. Telegram: tras arrancar, el vigilante del libro de órdenes y el maker dicen a cuántos directorios han llegado («Connected: X/N»), con un aviso si no son todos. De la 0.43.0-xbt10: el libro de órdenes muestra el CoinJoin máximo que pueden cubrir 1, 2 y 3 makers. Tus carteras se conservan. Jam v2.0.0-beta.4-xbt10.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
