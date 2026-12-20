import './style.css'
import { removeBackground } from '@imgly/background-removal'
import { supabase } from './supabase.js'

document.querySelector('#app').innerHTML = `
  <div class="app-container">
    <header class="navbar">
      <a class="brand" href="#home">
        <img src="/logo-mosaikku.png" alt="MOSAIKKU Logo">
      </a>
      <nav>
        <a href="#home">Home</a>
        <a href="#editor">Editor</a>
        <a href="#gallery">My Gallery</a>
      </nav>
      <button class="profile-btn" id="accountBtn" type="button">My Account</button>
    </header>

    <main id="home">
      <section class="hero">
        <div class="hero-text">
          <span class="eyebrow">✦ YOUR CREATIVE PIXEL STUDIO ✦</span>
          <h1>Turn your photos into<br>
            <span>little pixels.</span>
          </h1>
          <p>Transform your favorite moments into adorable
            pixel art. Create, customize, and save your memories!</p>
          <a href="#editor" class="primary-btn">Start Creating ✨</a>
        </div>
        <div class="hero-art">
          <div class="art-card">
            <span>✿</span>
            <div class="pixel-icon">MOSAIKKU</div>
            <p>Your memories, pixel by pixel.</p>
          </div>
        </div>
      </section>

      <section class="editor-section" id="editor">
        <div class="section-heading">
          <span>LET'S CREATE SOMETHING</span>
          <h2>Pixel Art Studio</h2>
          <p>Upload your photo and turn it into pixel art!</p>
        </div>

        <div class="editor-layout">
          <aside class="editor-tools">
            <h3>✦ Your Tools</h3>

            <label class="tool-label" for="photoInput">Upload Photo</label>
            <input type="file" id="photoInput"
              accept="image/jpeg,image/png,image/webp">

            <div class="tool-group">
              <h4>Crop Ratio</h4>
              <div class="ratio-options">
                <button class="ratio-btn active" data-ratio="1">1:1</button>
                <button class="ratio-btn" data-ratio="0.8">4:5</button>
                <button class="ratio-btn" data-ratio="0.5625">9:16</button>
              </div>
            </div>

            <div class="tool-group">
    <h4>Crop Position — Horizontal</h4>
    <input type="range" id="cropX" min="-100" max="100" value="0">
    <div class="range-info">
      <span>Left</span>
      <strong id="cropXValue">Center</strong>
      <span>Right</span>
    </div>
  </div>

  <div class="tool-group">
    <h4>Crop Position — Vertical</h4>
    <input type="range" id="cropY" min="-100" max="100" value="0">
    <div class="range-info">
      <span>Top</span>
      <strong id="cropYValue">Center</strong>
      <span>Bottom</span>
    </div>
  </div>

            <div class="tool-group">
              <h4>Pixelate Level</h4>
              <input type="range" id="pixelLevel"
                min="4" max="40" value="12">
              <div class="range-info">
                <span>Soft</span>
                <strong id="pixelValue">12</strong>
                <span>Strong</span>
              </div>
            </div>

            <div class="tool-group">
              <h4>Color Preset</h4>
              <select id="colorPreset">
                <option value="original">Original Colors</option>
                <option value="pastel">Cozy Pastel</option>
                <option value="gameboy">GameBoy Retro</option>
                <option value="cyberpunk">Cyberpunk Neon</option>
              </select>
            </div>

            <button id="removeBgBtn" class="remove-bg-btn">
            ✨ Remove Background
          </button>
          <p id="bgStatus"></p>
          <div class="tool-group">
          <h4>Background Replacement</h4>

          <select id="bgColor">
            <option value="transparent">Transparent</option>
            <option value="#fff5d0">Cream</option>
            <option value="#a3c3f5">Pastel Blue</option>
            <option value="#f8c8dc">Soft Pink</option>
            <option value="#d8c8f0">Lavender</option>
            <option value="#ffffff">White</option>
          </select>
          </div>
          <div class="tool-group">
        <h4>Text Editor ✨</h4>

        <input
          type="text"
          id="textInput"
          placeholder="Write something cute..."
        >

        <label>Text Color</label>
        <input
          type="color"
          id="textColor"
          value="#364c74"
        >

        <label>Text Size</label>
        <input
          type="range"
          id="textSize"
          min="12"
          max="80"
          value="32"
        >

        <label>Text Position</label>
        <select id="textPosition">
          <option value="top">Top</option>
          <option value="center" selected>Center</option>
          <option value="bottom">Bottom</option>
        </select>
        </div>

        <div class="tool-group">
          <h4>Pixel Stickers ✨</h4>

          <div id="stickerGallery" class="sticker-gallery"></div>

          <label>Sticker Size</label>
          <input
            type="range"
            id="stickerSize"
            min="30"
            max="200"
            value="80"
          >

          <button id="removeSticker" type="button">
            Remove Selected Sticker
          </button>
        </div>

          <button id="resetEditor" class="reset-btn">
          Reset Editor ↺
          </button>
          </aside>

          <div class="editor-workspace">
            <div class="canvas-heading">
              <h3>My Canvas ♡</h3>
              <span id="canvasStatus">No photo uploaded</span>
            </div>

            
<div class="canvas-area" id="canvasArea">
  <div id="emptyCanvas">
    <span>✿</span>
    <h3>Your canvas is waiting!</h3>
    <p>Upload a photo to start creating.</p>
  </div>

  <div class="comparison-wrap" id="comparisonWrap" hidden>
    <canvas id="originalCanvas"></canvas>
    <canvas id="pixelCanvas"></canvas>
    <canvas id="stickerCanvas"></canvas>

    <div class="comparison-line" id="comparisonLine">
      <span>↔</span>
    </div>

    <div class="comparison-label original-label">ORIGINAL</div>
    <div class="comparison-label pixel-label">PIXEL ART</div>

    <input
      type="range"
      id="compareSlider"
      min="0"
      max="100"
      value="50"
      aria-label="Compare original and pixel art"
    >
  </div>
</div>


            <div class="canvas-footer">
              <span>✦ MOSAIKKU PIXEL STUDIO</span>
              <button id="downloadPng" disabled>Download PNG ↓</button>
              <button id="saveToGallery" type="button">
                Save to My Gallery
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="gallery-section" id="gallery">
        <div class="section-heading">
          <span>YOUR CREATIVE MEMORIES</span>
          <h2>My Gallery ♡</h2>
          <p>Your pixel creations will live here.</p>
        </div>
        <div id="galleryGrid" class="gallery-grid">
          <div class="empty-gallery">
            ✿
            <p>No creations yet. Let's make your first one!</p>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <img src="/logo-mosaikku.png" alt="MOSAIKKU">
      <p>Made with ♡ by MOSAIKKU</p>
    </footer>
    <div class="auth-modal" id="authModal" hidden>
      <div class="auth-card">
        <button class="auth-close" id="closeAuthModal" type="button">×</button>

        <div id="authFormWrap">
          <span class="eyebrow">✦ MOSAIKKU ACCOUNT ✦</span>
          <h3 id="authTitle">Welcome Back!</h3>
          <p id="authSubtitle">Log in to save and manage your pixel creations.</p>

          <form id="authForm" class="auth-form">
            <input type="email" id="authEmail" placeholder="Email address" required>
            <input type="password" id="authPassword" placeholder="Password (min. 8 characters)" minlength="8" required>
            <button type="submit" id="authSubmitBtn" class="primary-btn">Log In</button>
          </form>

          <p id="authMessage" class="auth-message"></p>

          <p class="auth-switch">
            <span id="authSwitchText">Don't have an account?</span>
            <button type="button" id="authSwitchBtn">Sign Up</button>
          </p>
        </div>

        <div id="accountInfoWrap" hidden>
          <span class="eyebrow">✦ LOGGED IN ✦</span>
          <h3>My Account ♡</h3>
          <p id="accountEmail" class="account-email"></p>
          <button type="button" id="logoutBtn" class="auth-logout">Log Out</button>
        </div>
      </div>
    </div>
  </div>
`

const photoInput = document.querySelector('#photoInput')
const originalCanvas = document.querySelector('#originalCanvas')
const originalCtx = originalCanvas.getContext('2d')

const canvas = document.querySelector('#pixelCanvas')
const ctx = canvas.getContext('2d')
const stickerCanvas = document.querySelector('#stickerCanvas')
const stickerCtx = stickerCanvas.getContext('2d')

let placedStickers = []
let activeStickerIndex = -1
let isDraggingSticker = false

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
const galleryGrid = document.querySelector('#galleryGrid')
const saveToGalleryBtn = document.querySelector('#saveToGallery')

let savedCreations = []

// Remove Selected Sticker
removeSticker.addEventListener('click', () => {
  if (activeStickerIndex === -1) return

  placedStickers.splice(activeStickerIndex, 1)

  activeStickerIndex = -1

  drawPixelArt()
})

const stickerFiles = [
  'bintang.png',
  'blink.png',
  'catguitar.png',
  'catstar.png',
  'fresh.png',
  'omg.png',
  'segi7.png',
  'shootz.png',
  'superstar.png',
  'swag.png',
  'tikus.png'
]

let selectedSticker = null
let stickerImage = null

let originalImage = null
let selectedRatio = 1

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
  let sx = 0, sy = 0, sw = originalImage.width, sh = originalImage.height

  if (imageRatio > selectedRatio) {
  sw = originalImage.height * selectedRatio

  const maxX = originalImage.width - sw
  sx = maxX * (Number(cropX.value) + 100) / 200

} else {
  sh = originalImage.width / selectedRatio

  const maxY = originalImage.height - sh
  sy = maxY * (Number(cropY.value) + 100) / 200
}

  smallCtx.drawImage(
    originalImage, sx, sy, sw, sh,
    0, 0, smallWidth, smallHeight
  )

originalCtx.clearRect(0, 0, width, height)

if (bgColor.value !== 'transparent') {
  originalCtx.fillStyle = bgColor.value
  originalCtx.fillRect(0, 0, width, height)
}

originalCtx.imageSmoothingEnabled = true
originalCtx.drawImage(
  originalImage,
  sx, sy, sw, sh,
  0, 0, width, height
)

  let imageData = smallCtx.getImageData(
    0, 0, smallWidth, smallHeight
  )

  const palettes = {
    pastel: [[255,245,208],[163,195,245],[93,126,181],[54,76,116]],
    gameboy: [[15,56,15],[48,98,48],[139,172,15],[155,188,15]],
    cyberpunk: [[20,10,45],[255,0,170],[0,240,255],[255,230,0]]
  }

  const palette = palettes[colorPreset.value]

  if (palette) {
    const data = imageData.data

    for (let i = 0; i < data.length; i += 4) {
      let bestColor = palette[0]
      let minDistance = Infinity

      for (const color of palette) {
        const distance =
          (data[i] - color[0]) ** 2 +
          (data[i+1] - color[1]) ** 2 +
          (data[i+2] - color[2]) ** 2

        if (distance < minDistance) {
          minDistance = distance
          bestColor = color
        }
      }

      data[i] = bestColor[0]
      data[i+1] = bestColor[1]
      data[i+2] = bestColor[2]
    }

    smallCtx.putImageData(imageData, 0, 0)
  }

  ctx.imageSmoothingEnabled = false
  ctx.clearRect(0, 0, width, height)

  if (bgColor.value !== 'transparent') {
    ctx.fillStyle = bgColor.value
    ctx.fillRect(0, 0, width, height)
  }

  ctx.drawImage(smallCanvas, 0, 0, width, height)
    // Text Editor Overlay
  function drawTextOverlay(context) {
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

  drawTextOverlay(originalCtx)
  drawTextOverlay(ctx)

comparisonWrap.hidden = false
emptyCanvas.hidden = true

downloadPng.disabled = false
canvasStatus.textContent = 'Your pixel art is ready!'
// Draw all placed stickers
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

document.querySelectorAll('.ratio-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.ratio-btn').forEach(btn =>
      btn.classList.remove('active')
    )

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

// Sticker Size Control
stickerSize.addEventListener('input', () => {
  if (activeStickerIndex === -1) return

  placedStickers[activeStickerIndex].size = Number(stickerSize.value)

  drawPixelArt()
})

// Display Sticker Gallery
stickerFiles.forEach((file) => {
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
    const size = Number(stickerSize.value)

    placedStickers.push({
      image: image,
      x: canvas.width / 2,
      y: canvas.height / 2,
      size: size
    })

    activeStickerIndex = placedStickers.length - 1

    drawPixelArt()

    document.querySelectorAll('.sticker-item').forEach(item => {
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

  const x = (event.clientX - rect.left) *
    (stickerCanvas.width / rect.width)

  const y = (event.clientY - rect.top) *
    (stickerCanvas.height / rect.height)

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

  const x = (event.clientX - rect.left) *
    (stickerCanvas.width / rect.width)

  const y = (event.clientY - rect.top) *
    (stickerCanvas.height / rect.height)

  placedStickers[activeStickerIndex].x = x
  placedStickers[activeStickerIndex].y = y

  drawPixelArt()
})

stickerCanvas.addEventListener('pointerup', () => {
  isDraggingSticker = false
})

stickerCanvas.addEventListener('pointercancel', () => {
  isDraggingSticker = false
})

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

  document.querySelectorAll('.ratio-btn').forEach(btn => {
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


downloadPng.addEventListener('click', () => {
  if (!originalImage) return

  const link = document.createElement('a')
  link.download = 'mosaikku-pixel-art.png'
const exportCanvas = document.createElement('canvas')
exportCanvas.width = canvas.width
exportCanvas.height = canvas.height

const exportCtx = exportCanvas.getContext('2d')

// Gambar pixel art dan teks
exportCtx.drawImage(canvas, 0, 0)

// Gambar semua stiker tanpa garis seleksi
placedStickers.forEach(sticker => {
  exportCtx.drawImage(
    sticker.image,
    sticker.x - sticker.size / 2,
    sticker.y - sticker.size / 2,
    sticker.size,
    sticker.size
  )
})
  link.href = exportCanvas.toDataURL('image/png')
  link.click()
})

// ===== ACCOUNT & SUPABASE GALLERY =====
const accountBtn = document.querySelector('#accountBtn')
const authModal = document.querySelector('#authModal')
const closeAuthModal = document.querySelector('#closeAuthModal')
const authFormWrap = document.querySelector('#authFormWrap')
const accountInfoWrap = document.querySelector('#accountInfoWrap')
const authTitle = document.querySelector('#authTitle')
const authSubtitle = document.querySelector('#authSubtitle')
const authForm = document.querySelector('#authForm')
const authEmail = document.querySelector('#authEmail')
const authPassword = document.querySelector('#authPassword')
const authSubmitBtn = document.querySelector('#authSubmitBtn')
const authMessage = document.querySelector('#authMessage')
const authSwitchText = document.querySelector('#authSwitchText')
const authSwitchBtn = document.querySelector('#authSwitchBtn')
const accountEmail = document.querySelector('#accountEmail')
const logoutBtn = document.querySelector('#logoutBtn')

let currentUser = null
let isSignUpMode = false

function openAuthModal(message = '') {
  authMessage.textContent = message
  if (currentUser) {
    authFormWrap.hidden = true
    accountInfoWrap.hidden = false
    accountEmail.textContent = currentUser.email
  } else {
    authFormWrap.hidden = false
    accountInfoWrap.hidden = true
  }
  authModal.hidden = false
}

function closeModal() {
  authModal.hidden = true
  authMessage.textContent = ''
}

function updateAuthModeUI() {
  authTitle.textContent = isSignUpMode ? 'Create Account' : 'Welcome Back!'
  authSubtitle.textContent = isSignUpMode
    ? 'Sign up to start building your pixel gallery.'
    : 'Log in to save and manage your pixel creations.'
  authSubmitBtn.textContent = isSignUpMode ? 'Sign Up' : 'Log In'
  authSwitchText.textContent = isSignUpMode
    ? 'Already have an account?'
    : "Don't have an account?"
  authSwitchBtn.textContent = isSignUpMode ? 'Log In' : 'Sign Up'
  authMessage.textContent = ''
}

accountBtn.addEventListener('click', () => openAuthModal())
closeAuthModal.addEventListener('click', closeModal)
authModal.addEventListener('click', (event) => {
  if (event.target === authModal) closeModal()
})

authSwitchBtn.addEventListener('click', () => {
  isSignUpMode = !isSignUpMode
  updateAuthModeUI()
})

authForm.addEventListener('submit', async (event) => {
  event.preventDefault()
  const email = authEmail.value.trim()
  const password = authPassword.value

  authSubmitBtn.disabled = true
  authMessage.textContent = isSignUpMode ? 'Creating account...' : 'Logging in...'

  try {
    if (isSignUpMode) {
      const { data, error } = await supabase.auth.signUp({ email, password })
      if (error) throw error

      if (!data.session) {
        authMessage.textContent = 'Account created! Please check your email to confirm, then log in.'
      } else {
        authForm.reset()
        closeModal()
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error

      authForm.reset()
      closeModal()
    }
  } catch (error) {
    authMessage.textContent = error.message
  } finally {
    authSubmitBtn.disabled = false
  }
})

logoutBtn.addEventListener('click', async () => {
  await supabase.auth.signOut()
  closeModal()
})

function updateUserUI(user) {
  currentUser = user
  if (user) {
    const shortName = user.email.split('@')[0]
    accountBtn.textContent = `♡ ${shortName}`
  } else {
    accountBtn.textContent = 'My Account'
  }
}

async function loadGallery() {
  if (!currentUser) {
    savedCreations = []
    renderGallery()
    return
  }

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', currentUser.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Failed to load gallery:', error)
    return
  }

  savedCreations = await Promise.all(
    (data || []).map(async (item) => {
      let displayUrl = ''
      const rawPath = item.result_image_url || item.original_image_url || ''

      if (rawPath.startsWith('http://') || rawPath.startsWith('https://')) {
        displayUrl = rawPath
      } else if (rawPath) {
        const bucketName = item.result_image_url ? 'edited-images' : 'original-images'
        const { data: signedData, error: signedError } = await supabase.storage
          .from(bucketName)
          .createSignedUrl(rawPath, 3600)

        if (!signedError && signedData?.signedUrl) {
          displayUrl = signedData.signedUrl
        }
      }

      return { ...item, displayUrl }
    })
  )

  renderGallery()
}

async function saveToGallery() {
  if (!originalImage) {
    alert('Please upload a photo first!')
    return
  }

  if (!currentUser) {
    openAuthModal('Please log in first to save your pixel art to My Gallery!')
    return
  }

  const defaultName = `MOSAIKKU ${new Date().toLocaleDateString('id-ID')}`
  const inputName = prompt('Name your creation:', defaultName)
  if (inputName === null) return
  const projectName = inputName.trim() || defaultName

  saveToGalleryBtn.disabled = true
  saveToGalleryBtn.textContent = 'Saving...'

  try {
    const exportCanvas = document.createElement('canvas')
    exportCanvas.width = canvas.width
    exportCanvas.height = canvas.height

    const exportCtx = exportCanvas.getContext('2d')
    exportCtx.drawImage(canvas, 0, 0)

    placedStickers.forEach((sticker) => {
      exportCtx.drawImage(
        sticker.image,
        sticker.x - sticker.size / 2,
        sticker.y - sticker.size / 2,
        sticker.size,
        sticker.size
      )
    })

    const blob = await new Promise((resolve) =>
      exportCanvas.toBlob(resolve, 'image/png')
    )
    if (!blob) throw new Error('Failed to generate PNG file.')

    const filePath = `${currentUser.id}/${Date.now()}.png`

    const { error: uploadError } = await supabase.storage
      .from('edited-images')
      .upload(filePath, blob, { contentType: 'image/png' })

    if (uploadError) throw uploadError

    const { error: insertError } = await supabase.from('projects').insert({
      user_id: currentUser.id,
      project_name: projectName,
      result_image_url: filePath,
      export_format: 'PNG'
    })

    if (insertError) {
      await supabase.storage.from('edited-images').remove([filePath])
      throw insertError
    }

    await loadGallery()
    alert('Your creation has been saved to My Gallery! ♡')
  } catch (error) {
    console.error(error)
    alert(`Failed to save: ${error.message}`)
  } finally {
    saveToGalleryBtn.disabled = false
    saveToGalleryBtn.textContent = 'Save to My Gallery'
  }
}

async function deleteCreation(id, storagePath) {
  if (!confirm('Delete this creation from your gallery?')) return

  if (storagePath && !storagePath.startsWith('http')) {
    await supabase.storage.from('edited-images').remove([storagePath])
  }

  await supabase.from('edit_settings').delete().eq('project_id', id)
  await supabase.from('stickers').delete().eq('project_id', id)

  const { error: dbError } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)

  if (dbError) {
    alert(`Failed to delete: ${dbError.message}`)
    return
  }

  await loadGallery()
}

function renderGallery() {
  galleryGrid.innerHTML = ''

  if (!currentUser) {
    galleryGrid.innerHTML = `
      <div class="empty-gallery">
        ✿
        <p>Log in to save and view your pixel creations here.</p>
      </div>
    `
    return
  }

  if (savedCreations.length === 0) {
    galleryGrid.innerHTML = `
      <div class="empty-gallery">
        ✿
        <p>No creations yet. Let's make your first one!</p>
      </div>
    `
    return
  }

  savedCreations.forEach((creation) => {
    const card = document.createElement('div')
    card.className = 'gallery-card'

    if (creation.displayUrl) {
      const img = document.createElement('img')
      img.src = creation.displayUrl
      img.alt = creation.project_name || 'MOSAIKKU Creation'
      card.appendChild(img)
    }

    const title = document.createElement('p')
    const strong = document.createElement('strong')
    strong.textContent = creation.project_name || 'Untitled'
    title.appendChild(strong)

    const date = document.createElement('p')
    date.textContent = new Date(creation.created_at).toLocaleDateString('id-ID')

    const actions = document.createElement('div')
    actions.className = 'gallery-actions'

    const dlBtn = document.createElement('button')
    dlBtn.type = 'button'
    dlBtn.className = 'gallery-btn'
    dlBtn.textContent = 'Download'
    dlBtn.addEventListener('click', async () => {
      if (!creation.displayUrl) {
        alert('Image link is not available.')
        return
      }
      try {
        const response = await fetch(creation.displayUrl)
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        const safeName = (creation.project_name || 'mosaikku')
          .toLowerCase()
          .replace(/[^a-z0-9-_]+/g, '-')
        link.href = url
        link.download = `${safeName}.png`
        link.click()
        URL.revokeObjectURL(url)
      } catch {
        window.open(creation.displayUrl, '_blank')
      }
    })

    const delBtn = document.createElement('button')
    delBtn.type = 'button'
    delBtn.className = 'gallery-btn delete'
    delBtn.textContent = 'Delete'
    delBtn.addEventListener('click', () =>
      deleteCreation(creation.id, creation.result_image_url)
    )

    actions.appendChild(dlBtn)
    actions.appendChild(delBtn)

    card.appendChild(title)
    card.appendChild(date)
    card.appendChild(actions)
    galleryGrid.appendChild(card)
  })
}

saveToGalleryBtn.addEventListener('click', saveToGallery)

supabase.auth.getSession().then(({ data: { session } }) => {
  updateUserUI(session?.user ?? null)
  loadGallery()
})

supabase.auth.onAuthStateChange((_event, session) => {
  updateUserUI(session?.user ?? null)
  setTimeout(() => {
    loadGallery()
  }, 0)
})

// Before-After Slider
compareSlider.addEventListener('input', () => {
  const value = compareSlider.value

  canvas.style.setProperty(
    '--compare-position',
    `${value}%`
  )

  comparisonLine.style.left = `${value}%`
})

// Drag Before-After Slider
let isDraggingComparison = false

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

// AI Background Removal
removeBgBtn.addEventListener('click', async () => {
  const file = photoInput.files[0]

  if (!file) {
    bgStatus.textContent = 'Please upload a photo first!'
    return
  }

  removeBgBtn.disabled = true
  bgStatus.textContent = 'AI is removing the background... Please wait ✨'

  try {
    const resultBlob = await removeBackground(file)
    const imageUrl = URL.createObjectURL(resultBlob)
    const processedImage = new Image()

    processedImage.onload = () => {
      originalImage = processedImage
      drawPixelArt()

      URL.revokeObjectURL(imageUrl)

      bgStatus.textContent = 'Background removed successfully! ♡'
      removeBgBtn.disabled = false
    }

    processedImage.onerror = () => {
      URL.revokeObjectURL(imageUrl)
      bgStatus.textContent = 'Unable to display the result.'
      removeBgBtn.disabled = false
    }

    processedImage.src = imageUrl

  } catch (error) {
    console.error(error)
    bgStatus.textContent = 'Failed to remove background. Please try again.'
    removeBgBtn.disabled = false
  }
})
