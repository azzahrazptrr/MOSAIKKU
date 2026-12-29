import { STICKER_FILES, COLOR_PALETTES } from '../constants/editorData.js'
import { applyColorPalette, createExportCanvas } from '../utils/imageHelper.js'

export function initEditor() {
  const photoInput = document.querySelector('#photoInput')
  const originalCanvas = document.querySelector('#originalCanvas')
  const originalCtx = originalCanvas.getContext('2d')

  const canvas = document.querySelector('#pixelCanvas')
  const ctx = canvas.getContext('2d')
  const stickerCanvas = document.querySelector('#stickerCanvas')
  const stickerCtx = stickerCanvas.getContext('2d')

  const comparisonWrap = document.querySelector('#comparisonWrap')
  const compareSlider = document.querySelector('#compareSlider')
  const comparisonLine = document.querySelector('#comparisonLine')
  const canvasArea = document.querySelector('#canvasArea')
  const emptyCanvas = document.querySelector('#emptyCanvas')
  const pixelLevel = document.querySelector('#pixelLevel')
  const cropX = document.querySelector('#cropX')
  const cropY = document.querySelector('#cropY')
  const cropXValue = document.querySelector('#cropXValue')
  const cropYValue = document.querySelector('#cropYValue')
  const pixelValue = document.querySelector('#pixelValue')
  const colorPreset = document.querySelector('#colorPreset')
  const downloadPng = document.querySelector('#downloadPng')
  const canvasStatus = document.querySelector('#canvasStatus')
  const removeBgBtn = document.querySelector('#removeBgBtn')
  const bgStatus = document.querySelector('#bgStatus')
  const bgColor = document.querySelector('#bgColor')
  const textInput = document.querySelector('#textInput')
  const textColor = document.querySelector('#textColor')
  const textSize = document.querySelector('#textSize')
  const textPosition = document.querySelector('#textPosition')
  const stickerGallery = document.querySelector('#stickerGallery')
  const stickerSize = document.querySelector('#stickerSize')
  const removeSticker = document.querySelector('#removeSticker')

  let placedStickers = []
  let activeStickerIndex = -1
  let isDraggingSticker = false
  let isDraggingComparison = false
  let originalImage = null
  let selectedRatio = 1

  function drawTextOverlay(context, width, height) {
    const text = textInput.value.trim()
    if (!text) return

    context.save()
    context.font = `bold ${Number(textSize.value)}px Arial`
    context.fillStyle = textColor.value
    context.textAlign = 'center'
    context.textBaseline = 'middle'

    let y = height / 2
    if (textPosition.value === 'top') {
      y = height * 0.12
    } else if (textPosition.value === 'bottom') {
      y = height * 0.88
    }

    context.fillText(text, width / 2, y, width * 0.9)
    context.restore()
  }

  function drawStickers(width, height) {
    stickerCanvas.width = width
    stickerCanvas.height = height
    stickerCtx.clearRect(0, 0, width, height)

    placedStickers.forEach((sticker, index) => {
      stickerCtx.drawImage(
        sticker.image,
        sticker.x - sticker.size / 2,
        sticker.y - sticker.size / 2,
        sticker.size,
        sticker.size
      )

      if (index === activeStickerIndex) {
        stickerCtx.strokeStyle = '#5d7eb5'
        stickerCtx.lineWidth = 3
        stickerCtx.strokeRect(
          sticker.x - sticker.size / 2,
          sticker.y - sticker.size / 2,
          sticker.size,
          sticker.size
        )
      }
    })
  }

  function drawPixelArt() {
    if (!originalImage) return

    const width = 600
    const height = Math.round(width / selectedRatio)

    canvas.width = width
    canvas.height = height
    originalCanvas.width = width
    originalCanvas.height = height

    const size = Number(pixelLevel.value)
    const smallCanvas = document.createElement('canvas')
    const smallCtx = smallCanvas.getContext('2d')

    const smallWidth = Math.max(1, Math.round(width / size))
    const smallHeight = Math.max(1, Math.round(height / size))

    smallCanvas.width = smallWidth
    smallCanvas.height = smallHeight

    const imageRatio = originalImage.width / originalImage.height
    let sx = 0
    let sy = 0
    let sw = originalImage.width
    let sh = originalImage.height

    if (imageRatio > selectedRatio) {
      sw = originalImage.height * selectedRatio
      const maxX = originalImage.width - sw
      sx = (maxX * (Number(cropX.value) + 100)) / 200
    } else {
      sh = originalImage.width / selectedRatio
      const maxY = originalImage.height - sh
      sy = (maxY * (Number(cropY.value) + 100)) / 200
    }

    smallCtx.drawImage(originalImage, sx, sy, sw, sh, 0, 0, smallWidth, smallHeight)

    originalCtx.clearRect(0, 0, width, height)
    if (bgColor.value !== 'transparent') {
      originalCtx.fillStyle = bgColor.value
      originalCtx.fillRect(0, 0, width, height)
    }
    originalCtx.imageSmoothingEnabled = true
    originalCtx.drawImage(originalImage, sx, sy, sw, sh, 0, 0, width, height)

    const palette = COLOR_PALETTES[colorPreset.value]
    if (palette) {
      const imageData = smallCtx.getImageData(0, 0, smallWidth, smallHeight)
      applyColorPalette(imageData, palette)
      smallCtx.putImageData(imageData, 0, 0)
    }

    ctx.imageSmoothingEnabled = false
    ctx.clearRect(0, 0, width, height)
    if (bgColor.value !== 'transparent') {
      ctx.fillStyle = bgColor.value
      ctx.fillRect(0, 0, width, height)
    }
    ctx.drawImage(smallCanvas, 0, 0, width, height)

    drawTextOverlay(originalCtx, width, height)
    drawTextOverlay(ctx, width, height)

    comparisonWrap.hidden = false
    emptyCanvas.hidden = true
    downloadPng.disabled = false
    canvasStatus.textContent = 'Your pixel art is ready!'

    drawStickers(width, height)
  }

  // Upload Photo
  photoInput.addEventListener('change', (event) => {
    const file = event.target.files[0]
    if (!file) return

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      alert('Please upload JPG, PNG, or WebP images.')
      return
    }

    const imageUrl = URL.createObjectURL(file)
    const image = new Image()

    image.onload = () => {
      originalImage = image
      canvas.style.setProperty('--compare-position', '50%')
      comparisonLine.style.left = '50%'
      compareSlider.value = 50
      drawPixelArt()
      URL.revokeObjectURL(imageUrl)
    }

    image.onerror = () => {
      URL.revokeObjectURL(imageUrl)
      alert('Unable to load this image.')
    }

    image.src = imageUrl
  })

  // Pixel Level
  pixelLevel.addEventListener('input', () => {
    pixelValue.textContent = pixelLevel.value
    drawPixelArt()
  })

  // Crop Horizontal
  cropX.addEventListener('input', () => {
    const value = Number(cropX.value)
    cropXValue.textContent =
      value === 0 ? 'Center' :
      value < 0 ? `${Math.abs(value)}% Left` :
      `${value}% Right`
    drawPixelArt()
  })

  // Crop Vertical
  cropY.addEventListener('input', () => {
    const value = Number(cropY.value)
    cropYValue.textContent =
      value === 0 ? 'Center' :
      value < 0 ? `${Math.abs(value)}% Top` :
      `${value}% Bottom`
    drawPixelArt()
  })

  colorPreset.addEventListener('change', drawPixelArt)
  bgColor.addEventListener('change', drawPixelArt)

  // Crop Ratio
  document.querySelectorAll('.ratio-btn').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.ratio-btn').forEach((btn) => btn.classList.remove('active'))
      button.classList.add('active')
      selectedRatio = Number(button.dataset.ratio)
      canvasArea.style.setProperty('--canvas-ratio', selectedRatio)
      canvasArea.style.maxWidth = `${600 * selectedRatio}px`
      drawPixelArt()
    })
  })

  // Text Editor Controls
  textInput.addEventListener('input', drawPixelArt)
  textColor.addEventListener('input', drawPixelArt)
  textSize.addEventListener('input', drawPixelArt)
  textPosition.addEventListener('change', drawPixelArt)

  // Sticker Size & Remove
  stickerSize.addEventListener('input', () => {
    if (activeStickerIndex === -1) return
    placedStickers[activeStickerIndex].size = Number(stickerSize.value)
    drawPixelArt()
  })

  removeSticker.addEventListener('click', () => {
    if (activeStickerIndex === -1) return
    placedStickers.splice(activeStickerIndex, 1)
    activeStickerIndex = -1
    drawPixelArt()
  })

  // Display Sticker Gallery
  STICKER_FILES.forEach((file) => {
    const button = document.createElement('button')
    button.className = 'sticker-item'
    button.type = 'button'

    const img = document.createElement('img')
    img.src = `/sticker/${file}`
    img.alt = file.replace('.png', '')

    button.appendChild(img)

    button.addEventListener('click', () => {
      const image = new Image()
      image.onload = () => {
        placedStickers.push({
          image,
          x: canvas.width / 2,
          y: canvas.height / 2,
          size: Number(stickerSize.value)
        })
        activeStickerIndex = placedStickers.length - 1
        drawPixelArt()

        document.querySelectorAll('.sticker-item').forEach((item) => {
          item.classList.remove('active')
        })
        button.classList.add('active')
      }
      image.src = `/sticker/${file}`
    })

    stickerGallery.appendChild(button)
  })

  // Sticker Drag and Drop
  stickerCanvas.addEventListener('pointerdown', (event) => {
    const rect = stickerCanvas.getBoundingClientRect()
    const x = (event.clientX - rect.left) * (stickerCanvas.width / rect.width)
    const y = (event.clientY - rect.top) * (stickerCanvas.height / rect.height)

    activeStickerIndex = -1

    for (let i = placedStickers.length - 1; i >= 0; i--) {
      const sticker = placedStickers[i]
      if (
        x >= sticker.x - sticker.size / 2 &&
        x <= sticker.x + sticker.size / 2 &&
        y >= sticker.y - sticker.size / 2 &&
        y <= sticker.y + sticker.size / 2
      ) {
        activeStickerIndex = i
        isDraggingSticker = true
        stickerCanvas.setPointerCapture(event.pointerId)
        drawPixelArt()
        break
      }
    }
  })

  stickerCanvas.addEventListener('pointermove', (event) => {
    if (!isDraggingSticker || activeStickerIndex === -1) return
    const rect = stickerCanvas.getBoundingClientRect()
    placedStickers[activeStickerIndex].x =
      (event.clientX - rect.left) * (stickerCanvas.width / rect.width)
    placedStickers[activeStickerIndex].y =
      (event.clientY - rect.top) * (stickerCanvas.height / rect.height)
    drawPixelArt()
  })

  stickerCanvas.addEventListener('pointerup', () => {
    isDraggingSticker = false
  })

  stickerCanvas.addEventListener('pointercancel', () => {
    isDraggingSticker = false
  })

  // Before-After Comparison Slider
  compareSlider.addEventListener('input', () => {
    const value = compareSlider.value
    canvas.style.setProperty('--compare-position', `${value}%`)
    comparisonLine.style.left = `${value}%`
  })

  comparisonLine.addEventListener('pointerdown', (event) => {
    isDraggingComparison = true
    comparisonLine.setPointerCapture(event.pointerId)
    event.preventDefault()
  })

  comparisonLine.addEventListener('pointermove', (event) => {
    if (!isDraggingComparison) return
    const rect = comparisonWrap.getBoundingClientRect()
    let value = ((event.clientX - rect.left) / rect.width) * 100
    value = Math.max(0, Math.min(100, value))
    compareSlider.value = value
    canvas.style.setProperty('--compare-position', `${value}%`)
    comparisonLine.style.left = `${value}%`
  })

  comparisonLine.addEventListener('pointerup', () => {
    isDraggingComparison = false
  })

  comparisonLine.addEventListener('pointercancel', () => {
    isDraggingComparison = false
  })

  // Reset Editor
  document.querySelector('#resetEditor').addEventListener('click', () => {
    originalImage = null
    photoInput.value = ''
    pixelLevel.value = 12
    pixelValue.textContent = '12'
    cropX.value = 0
    cropY.value = 0
    cropXValue.textContent = 'Center'
    cropYValue.textContent = 'Center'
    colorPreset.value = 'original'
    bgColor.value = 'transparent'
    textInput.value = ''
    textColor.value = '#364c74'
    textSize.value = 32
    textPosition.value = 'center'
    stickerSize.value = 80
    placedStickers = []
    activeStickerIndex = -1
    originalCtx.clearRect(0, 0, originalCanvas.width, originalCanvas.height)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    stickerCtx.clearRect(0, 0, stickerCanvas.width, stickerCanvas.height)
    selectedRatio = 1

    document.querySelectorAll('.ratio-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ratio === '1')
    })

    comparisonWrap.hidden = true
    emptyCanvas.hidden = false
    compareSlider.value = 50
    comparisonLine.style.left = '50%'
    downloadPng.disabled = true
    canvasStatus.textContent = 'No photo uploaded'
    bgStatus.textContent = ''
    removeBgBtn.disabled = false
    canvasArea.style.setProperty('--canvas-ratio', 1)
    canvasArea.style.maxWidth = '600px'
  })

  // Download PNG
  downloadPng.addEventListener('click', () => {
    if (!originalImage) return
    const exportCanvas = createExportCanvas(canvas, placedStickers)
    const link = document.createElement('a')
    link.download = 'mosaikku-pixel-art.png'
    link.href = exportCanvas.toDataURL('image/png')
    link.click()
  })

  return {
    getOriginalImage: () => originalImage,
    setOriginalImage: (img) => {
      originalImage = img
    },
    getPixelCanvas: () => canvas,
    getPlacedStickers: () => placedStickers,
    drawPixelArt
  }
}
