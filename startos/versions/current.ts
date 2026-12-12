import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.44.1 = JoinMarket-NG 0.44.1, XBT build xbt7 (image tag 0.44.1-xbt7). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.44.1:6',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.44.1-xbt7. Jam now uses a fourth BLAKE2b directory, run by a community member (xusgpbyd…onion), next to the other three: if one is down, the market keeps going on the others. If you run a maker, it now announces on all four. Jam v2.0.0-beta.4-xbt14. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.44.1-xbt7. Jam usa ahora un cuarto directorio BLAKE2b, de un miembro de la comunidad (xusgpbyd…onion), además de los otros tres: si uno se cae, el mercado sigue en los demás. Si tienes un maker, ahora se anuncia en los cuatro. Jam v2.0.0-beta.4-xbt14. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
