export function applyColorPalette(imageData, palette) {
  if (!palette) return imageData

  const data = imageData.data

  for (let i = 0; i < data.length; i += 4) {
    let bestColor = palette[0]
    let minDistance = Infinity

    for (const color of palette) {
      const distance =
        (data[i] - color[0]) ** 2 +
        (data[i + 1] - color[1]) ** 2 +
        (data[i + 2] - color[2]) ** 2

      if (distance < minDistance) {
        minDistance = distance
        bestColor = color
      }
    }

    data[i] = bestColor[0]
    data[i + 1] = bestColor[1]
    data[i + 2] = bestColor[2]
  }

  return imageData
}

export function createExportCanvas(pixelCanvas, placedStickers) {
  const exportCanvas = document.createElement('canvas')
  exportCanvas.width = pixelCanvas.width
  exportCanvas.height = pixelCanvas.height

  const exportCtx = exportCanvas.getContext('2d')

  // Gambar pixel art dan teks
  exportCtx.drawImage(pixelCanvas, 0, 0)

  // Gambar semua stiker tanpa garis seleksi
  placedStickers.forEach((sticker) => {
    exportCtx.drawImage(
      sticker.image,
      sticker.x - sticker.size / 2,
      sticker.y - sticker.size / 2,
      sticker.size,
      sticker.size
    )
  })

  return exportCanvas
}
