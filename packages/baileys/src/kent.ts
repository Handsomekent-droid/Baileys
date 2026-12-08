// Kent Baileys - by Handsomekent-droid
// Makes buttons easy for Traxs and any bot using Kent Baileys

export const KENT_BRAND = 'Kent Baileys by Handsomekent-droid'
export const KENT_VERSION = '7.1.2-kent.1'

export function kentButton(text: string, id: string) {
  return { buttonId: id, buttonText: { displayText: text }, type: 1 }
}

export function kentButtonsMessage(caption: string, buttons: { text: string, id: string }[], footer = KENT_BRAND) {
  return {
    text: caption,
    footer,
    buttons: buttons.map(b => kentButton(b.text, b.id)),
    headerType: 1,
    viewOnce: true
  }
}

export function kentPairingMessage(phone: string, code: string) {
  return `*${KENT_BRAND}*\n\nYour pairing code for ${phone} is:\n\n*${code}*\n\nEnter it in WhatsApp > Linked Devices > Link with phone number.\n\nPowered by Kent Baileys`
}
