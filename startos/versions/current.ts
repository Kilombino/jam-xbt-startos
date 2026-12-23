import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.45.0 = JoinMarket-NG 0.45.0, XBT build xbt2 (image tag 0.45.0-xbt2). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.45.0:1',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.45.0-xbt2. On the Send page, when jar 0 (Apricot) only lets a CoinJoin spend your largest deposit, you can now tick "Combine these coins anyway". The CoinJoin then spends all the selected coins of jar 0 together, even for a small amount, which also consolidates them. This links them publicly as one owner\'s (there is a warning), and fidelity bonds are never included. Also fixed: the Details button in Select UTXOs closed the dialog. Works with makers and directories still on 0.45.0-xbt1. Jam v2.0.0-beta.4-xbt15. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.45.0-xbt2. En Enviar, cuando el bote 0 (Apricot) solo deja gastar tu mayor depósito en un CoinJoin, ahora puedes marcar «Juntar estas monedas de todos modos». El CoinJoin gasta entonces juntas todas las monedas seleccionadas del bote 0, aunque el importe sea pequeño, y así también las consolida. Eso las enlaza a la vista de todos como del mismo dueño (hay un aviso), y los bonos de fidelidad nunca se incluyen. Arreglado también: el botón Detalles de «Seleccionar UTXOs» cerraba el diálogo. Funciona con makers y directorios que sigan en 0.45.0-xbt1. Jam v2.0.0-beta.4-xbt15. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
