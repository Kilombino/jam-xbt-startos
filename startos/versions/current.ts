import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.44.1 = JoinMarket-NG 0.44.1, XBT build xbt6 (image tag 0.44.1-xbt6). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.44.1:5',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.44.1-xbt6. A maker that just started now shows in the order book with its fidelity bond within seconds (it could take up to a minute). The Jar UTXO list no longer shows the cj-out tag twice. Jam v2.0.0-beta.4-xbt14. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.44.1-xbt6. Un maker que acaba de arrancar aparece ahora en el libro de órdenes con su bono de fidelidad en segundos (podía tardar hasta un minuto). La lista de UTXO del bote ya no muestra la etiqueta cj-out dos veces. Jam v2.0.0-beta.4-xbt14. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
