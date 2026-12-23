import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.45.0 = JoinMarket-NG 0.45.0, XBT build xbt3 (image tag 0.45.0-xbt3). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.45.0:2',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.45.0-xbt3. On the Send page, an address of the jar you are sending from no longer blocks the send: you get a warning that explains the privacy cost instead (the coins stay in the same jar and can be linked later), and the confirmation says so too. Handy to consolidate coins inside one jar, with or without CoinJoin. The amount field now shows thousands separators while you type (1,000,000), and the Community Discord link is updated. Only Jam changes (v2.0.0-beta.4-xbt16); the engine is the same as 0.45.0-xbt2. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.45.0-xbt3. En Enviar, una dirección del bote desde el que envías ya no bloquea el envío: en su lugar sale un aviso que explica lo que pierdes de privacidad (las monedas se quedan en el mismo bote y luego se pueden relacionar), y la confirmación también lo dice. Sirve para consolidar monedas dentro de un bote, con o sin CoinJoin. El campo Importe muestra ahora separadores de miles mientras escribes (1.000.000), y el enlace de Discord de Comunidad está actualizado. Solo cambia Jam (v2.0.0-beta.4-xbt16); el motor es el mismo que en 0.45.0-xbt2. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
