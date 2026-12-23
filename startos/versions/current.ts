import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// 0.45.0 = JoinMarket-NG 0.45.0, XBT build xbt4 (image tag 0.45.0-xbt4). See UPDATING.md.
export const current = VersionInfo.of({
  version: '0.45.0:3',
  releaseNotes: {
    en_US:
      'JoinBlaket 0.45.0-xbt4. Sweep on the Send page now always matches the coins you can spend: freezing or unfreezing coins updates the amount and the coins, and the confirmation lists exactly the coins spent (before, a sweep could show an old total and fail with "Input UTXO is frozen"). The Send page explains frozen coins, and the message after "Select UTXOs" is fixed. New: a direct send can combine coins from several jars on purpose (off by default, with a privacy warning; fidelity bonds never included). Earn has a short "How does Earn use my jars?" section. Jam v2.0.0-beta.4-xbt17. Your wallets are kept.',
    es_ES:
      'JoinBlaket 0.45.0-xbt4. «Vaciar» en Enviar coincide siempre con las monedas que puedes gastar: congelar o descongelar monedas actualiza el importe y las monedas, y la confirmación lista exactamente las que se gastan (antes podía mostrar un total viejo y fallar con «Input UTXO is frozen»). Enviar explica las monedas congeladas y se corrige el mensaje tras «Elegir UTXOs». Nuevo: un envío directo puede juntar monedas de varios botes a propósito (desactivado por defecto, con aviso de privacidad; nunca incluye bonos de fidelidad). Ganar tiene una sección corta «¿Cómo usa Earn mis botes?». Jam v2.0.0-beta.4-xbt17. Tus carteras se conservan.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
