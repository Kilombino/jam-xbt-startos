import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.44.1 = JoinMarket-NG 0.44.1, XBT build xbt2 (image tag 0.44.1-xbt2). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.44.1:1',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.44.1-xbt2. Jam no longer stops when the node is slow to answer once, and it comes back by itself after any stop (0.44.1:0 could stay down until a manual restart). The node is now its own health check, which only reports a problem after two minutes without an answer. A maker that starts Earn now shows its fidelity bond in the order book within a minute (it could show 0 until Earn was restarted). No more "DENIED listunspent" lines in the log. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.44.1-xbt2. Jam ya no se para porque el nodo tarde una vez en responder, y vuelve solo tras cualquier parada (0.44.1:0 podía quedarse parado hasta reiniciarlo a mano). El nodo tiene ahora su propia comprobación de salud, que solo avisa tras dos minutos sin respuesta. Un maker que arranca Earn muestra su bono de fidelidad en el libro de órdenes en menos de un minuto (podía salir a 0 hasta reiniciar Earn). Se acabaron las líneas "DENIED listunspent" en el registro. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
