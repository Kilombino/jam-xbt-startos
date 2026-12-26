import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.45.0 = JoinMarket-NG 0.45.0, XBT build xbt6 (image tag 0.45.0-xbt6). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.45.0:5',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.45.0-xbt6. When you combine coins from several jars, "Select UTXOs" lists the coins of all the chosen jars and you pick exactly which ones to spend (nothing gets frozen; frozen coins and fidelity bonds can\'t be picked). If the coins come from two or more jars, the change goes to Apricot, to the full address shown in the form and the confirmation, whatever jar you send from. Sweep sends exactly the picked coins, without change. Also for CoinJoins. Jam v2.0.0-beta.4-xbt19. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.45.0-xbt6. Al juntar monedas de varios botes, «Select UTXOs» lista las monedas de todos los botes elegidos y eliges exactamente cuáles gastar (no se congela nada; las monedas congeladas y los bonos de fidelidad no se pueden elegir). Si las monedas son de dos o más botes, el cambio va a Apricot, a la dirección completa que ves en el formulario y en la confirmación, envíes desde el bote que envíes. «Vaciar» envía exactamente las monedas elegidas, sin cambio. También en CoinJoin. Jam v2.0.0-beta.4-xbt19. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
