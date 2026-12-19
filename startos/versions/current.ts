import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.45.0 = JoinMarket-NG 0.45.0, XBT build xbt1 (image tag 0.45.0-xbt1). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.45.0:0',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.45.0-xbt1, on JoinMarket-NG 0.45.0. Sturdier directories and makers (memory limits, busy peers can no longer crowd out other offers), fewer failed CoinJoins (the taker broadcasts itself if the makers do not, a directory dropping mid-round no longer ends it, a restarted taker can retry at once), a destination address of another network is refused before any maker is contacted, and no more addresses, descriptors or seed words in the logs. Everything JoinBlaket adds stays as it was. Works with makers, takers and directories still on 0.44.1-xbt7. Jam v2.0.0-beta.4-xbt14. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.45.0-xbt1, sobre JoinMarket-NG 0.45.0. Directorios y makers más robustos (límites de memoria, unos pocos peers ruidosos ya no tapan las ofertas de los demás), menos CoinJoins fallidos (el taker difunde la tx él mismo si los makers no lo hacen, la caída de un directorio a mitad de ronda ya no la corta, un taker reiniciado puede reintentar enseguida), una dirección de destino de otra red se rechaza antes de contactar con ningún maker, y ya no salen direcciones, descriptores ni palabras de la semilla en los registros. Todo lo propio de JoinBlaket sigue igual. Funciona con makers, takers y directorios que sigan en 0.44.1-xbt7. Jam v2.0.0-beta.4-xbt14. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
