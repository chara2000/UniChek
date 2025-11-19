import QRCode from 'qrcode'

/**
 * Genera un código QR como imagen base64
 * @param {string} text - Texto a codificar
 * @param {number} size - Tamaño de la imagen (default: 300)
 * @returns {Promise<string>} Imagen en base64
 */
export const generateQRCode = async (text, size = 300) => {
  try {
    const qrDataURL = await QRCode.toDataURL(text, {
      width: size,
      margin: 2,
      color: {
        dark: '#004991',
        light: '#FFFFFF'
      }
    })
    return qrDataURL
  } catch (error) {
    console.error('Error generando QR:', error)
    throw error
  }
}

/**
 * Descarga el código QR como imagen PNG
 * @param {string} dataURL - Imagen en base64
 * @param {string} filename - Nombre del archivo
 */
export const downloadQRCode = (dataURL, filename = 'qrcode.png') => {
  const link = document.createElement('a')
  link.download = filename
  link.href = dataURL
  link.click()
}

