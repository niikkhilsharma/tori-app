import { Linking } from 'react-native'
import { postRequestMessage } from './constants'

const WHATSAPP_BOT_NUMBER =
  process.env.EXPO_PUBLIC_WHATSAPP_BOT_NUMBER || process.env.NEXT_PUBLIC_WHATSAPP_BOT_NUMBER

if (!WHATSAPP_BOT_NUMBER) {
  throw new Error('Set EXPO_PUBLIC_WHATSAPP_BOT_NUMBER or NEXT_PUBLIC_WHATSAPP_BOT_NUMBER')
}

export function postRequestUrl() {
  return `https://wa.me/${WHATSAPP_BOT_NUMBER}?text=${encodeURIComponent(postRequestMessage)}`
}

export function openWhatsApp() {
  return Linking.openURL(postRequestUrl())
}
