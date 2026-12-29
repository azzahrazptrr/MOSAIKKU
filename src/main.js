import './style.css'
import { initEditor } from './modules/editor.js'
import { initBgRemoval } from './modules/bgRemoval.js'
import { initAuth } from './modules/auth.js'
import { initGallery } from './modules/gallery.js'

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
          <div class="hero-art">
          <img
            src="/logo-depan.png"
            style="width: 320px; max-width: 100%; height: auto; display: block; object-fit: contain; clip-path: inset(4% 4% 4% 4% round 34px); transform: rotate(3deg); filter: drop-shadow(10px 14px 18px rgba(54, 76, 116, 0.16));"
          >
        </div>
        </div>
      </section>

      <section class="editor-section" id="editor">
        <div class="section-heading">
          <span>LET'S CREATE SOMETHING</span>
          <h2>Pixel Art Studio</h2>
          <p>Pick a tool group on the left to edit without scrolling.</p>
        </div>

        <div class="editor-dashboard">
          <!-- LEFT VERTICAL SIDEBAR -->
          <aside class="studio-sidebar" aria-label="Editor tool categories">
            <div class="sidebar-brand">
              <div class="sidebar-avatar" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <rect x="3" y="3" width="6" height="6" rx="1"/>
                  <rect x="11" y="3" width="4" height="4" rx="1" opacity="0.6"/>
                  <rect x="17" y="3" width="4" height="4" rx="1" opacity="0.4"/>
                  <rect x="3" y="11" width="4" height="4" rx="1" opacity="0.5"/>
                  <rect x="9" y="9" width="6" height="6" rx="1"/>
                  <rect x="17" y="9" width="4" height="6" rx="1" opacity="0.7"/>
                  <rect x="3" y="17" width="6" height="4" rx="1" opacity="0.7"/>
                  <rect x="11" y="17" width="4" height="4" rx="1" opacity="0.5"/>
                  <rect x="17" y="17" width="4" height="4" rx="1"/>
                </svg>
              </div>
              <div>
                <strong>Your Tools</strong>
                <span>Pixel Studio</span>
              </div>
            </div>

            <div class="sidebar-nav" role="tablist">
              <button class="studio-tab active" type="button" role="tab" aria-selected="true" data-tab="crop">
                <span class="tab-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 2v14a2 2 0 0 0 2 2h14"/>
                    <path d="M18 22V8a2 2 0 0 0-2-2H2"/>
                  </svg>
                </span>
                <span class="tab-label">Photo &amp; Crop</span>
              </button>

              <button class="studio-tab" type="button" role="tab" aria-selected="false" data-tab="pixel">
                <span class="tab-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1"/>
                    <rect x="14" y="3" width="7" height="7" rx="1"/>
                    <rect x="3" y="14" width="7" height="7" rx="1"/>
                    <rect x="14" y="14" width="7" height="7" rx="1"/>
                  </svg>
                </span>
                <span class="tab-label">Pixel &amp; Color</span>
              </button>

              <button class="studio-tab" type="button" role="tab" aria-selected="false" data-tab="bg">
                <span class="tab-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>
                  </svg>
                </span>
                <span class="tab-label">Background</span>
              </button>

              <button class="studio-tab" type="button" role="tab" aria-selected="false" data-tab="text">
                <span class="tab-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="4 7 4 4 20 4 20 7"/>
                    <line x1="9" y1="20" x2="15" y2="20"/>
                    <line x1="12" y1="4" x2="12" y2="20"/>
                  </svg>
                </span>
                <span class="tab-label">Text</span>
              </button>

              <button class="studio-tab" type="button" role="tab" aria-selected="false" data-tab="sticker">
                <span class="tab-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="9"/>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                    <line x1="9" y1="9" x2="9.01" y2="9"/>
                    <line x1="15" y1="9" x2="15.01" y2="9"/>
                  </svg>
                </span>
                <span class="tab-label">Stickers</span>
              </button>
            </div>

            <button id="resetEditor" class="sidebar-reset-btn" type="button">
              <span class="tab-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/>
                  <path d="M3 3v5h5"/>
                </svg>
              </span>
              <span>Reset Editor</span>
            </button>
          </aside>

          <!-- MIDDLE GROUPED TOOL PANEL -->
          <div class="editor-tools-panel">
            <!-- GROUP 1: PHOTO & CROP -->
            <div class="tool-panel" data-panel="crop">
              <div class="panel-header">
                <h3>Photo &amp; Crop</h3>
                <span>Step 1 of 5</span>
              </div>

              <div class="tool-card">
                <label class="card-title" for="photoInput">Upload Photo</label>
                <label class="upload-dropzone" id="uploadDropzone" for="photoInput">
                  <span class="upload-zone-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                  </span>
                  <strong>Choose Photo</strong>
                  <small id="photoFileName">JPG, PNG, or WebP</small>
                </label>
                <input type="file" id="photoInput" class="sr-only"
                  accept="image/jpeg,image/png,image/webp">
              </div>

              <div class="tool-card">
                <h4>Crop Ratio</h4>
                <div class="ratio-options">
                  <button class="ratio-btn active" type="button" data-ratio="1">1:1</button>
                  <button class="ratio-btn" type="button" data-ratio="0.8">4:5</button>
                  <button class="ratio-btn" type="button" data-ratio="0.5625">9:16</button>
                </div>
              </div>

              <div class="tool-card">
                <h4>Crop Position</h4>
                <div class="field-block">
                  <div class="field-head">
                    <label for="cropX">Horizontal</label>
                    <strong id="cropXValue" class="value-pill">Center</strong>
                  </div>
                  <input type="range" id="cropX" min="-100" max="100" value="0">
                  <div class="range-info">
                    <span>Left</span>
                    <span>Right</span>
                  </div>
                </div>

                <div class="field-block">
                  <div class="field-head">
                    <label for="cropY">Vertical</label>
                    <strong id="cropYValue" class="value-pill">Center</strong>
                  </div>
                  <input type="range" id="cropY" min="-100" max="100" value="0">
                  <div class="range-info">
                    <span>Top</span>
                    <span>Bottom</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- GROUP 2: PIXEL & COLOR -->
            <div class="tool-panel" data-panel="pixel" hidden>
              <div class="panel-header">
                <h3>Pixel &amp; Color</h3>
                <span>Step 2 of 5</span>
              </div>

              <div class="tool-card">
                <div class="field-head">
                  <label class="card-title inline" for="pixelLevel">Pixelate Level</label>
                  <strong id="pixelValue" class="value-pill">12</strong>
                </div>
                <input type="range" id="pixelLevel" min="4" max="40" value="12">
                <div class="range-info">
                  <span>Soft (4)</span>
                  <span>Strong (40)</span>
                </div>
              </div>

              <div class="tool-card">
                <label class="card-title" for="colorPreset">Color Preset</label>
                <div class="preset-grid" id="presetGrid">
                  <button class="preset-card active" type="button" data-preset="original">
                    <span class="preset-dots original-dots">
                      <i></i><i></i><i></i><i></i>
                    </span>
                    <span>Original</span>
                  </button>
                  <button class="preset-card" type="button" data-preset="pastel">
                    <span class="preset-dots">
                      <i style="background:#fff5d0"></i>
                      <i style="background:#a3c3f5"></i>
                      <i style="background:#5d7eb5"></i>
                      <i style="background:#364c74"></i>
                    </span>
                    <span>Cozy Pastel</span>
                  </button>
                  <button class="preset-card" type="button" data-preset="gameboy">
                    <span class="preset-dots">
                      <i style="background:#0f380f"></i>
                      <i style="background:#306230"></i>
                      <i style="background:#8bac0f"></i>
                      <i style="background:#9bbc0f"></i>
                    </span>
                    <span>GameBoy</span>
                  </button>
                  <button class="preset-card" type="button" data-preset="cyberpunk">
                    <span class="preset-dots">
                      <i style="background:#140a2d"></i>
                      <i style="background:#ff00aa"></i>
                      <i style="background:#00f0ff"></i>
                      <i style="background:#ffe600"></i>
                    </span>
                    <span>Cyberpunk</span>
                  </button>
                </div>
                <select id="colorPreset" class="studio-select">
                  <option value="original">Original Colors</option>
                  <option value="pastel">Cozy Pastel</option>
                  <option value="gameboy">GameBoy Retro</option>
                  <option value="cyberpunk">Cyberpunk Neon</option>
                </select>
              </div>
            </div>

            <!-- GROUP 3: BACKGROUND -->
            <div class="tool-panel" data-panel="bg" hidden>
              <div class="panel-header">
                <h3>Background</h3>
                <span>Step 3 of 5</span>
              </div>

              <div class="tool-card">
                <h4>AI Cutout</h4>
                <p class="card-desc">Remove the photo background directly in your browser using AI.</p>
                <button id="removeBgBtn" class="remove-bg-btn" type="button">
                  ✨ Remove Background
                </button>
                <p id="bgStatus" class="status-note"></p>
              </div>

              <div class="tool-card">
                <label class="card-title" for="bgColor">Background Replacement</label>
                <div class="swatch-row" id="bgSwatches">
                  <button class="bg-swatch swatch-transparent active" type="button" data-bg="transparent" title="Transparent" aria-label="Transparent"></button>
                  <button class="bg-swatch" type="button" data-bg="#fff5d0" style="background:#fff5d0" title="Cream" aria-label="Cream"></button>
                  <button class="bg-swatch" type="button" data-bg="#a3c3f5" style="background:#a3c3f5" title="Pastel Blue" aria-label="Pastel Blue"></button>
                  <button class="bg-swatch" type="button" data-bg="#f8c8dc" style="background:#f8c8dc" title="Soft Pink" aria-label="Soft Pink"></button>
                  <button class="bg-swatch" type="button" data-bg="#d8c8f0" style="background:#d8c8f0" title="Lavender" aria-label="Lavender"></button>
                  <button class="bg-swatch" type="button" data-bg="#ffffff" style="background:#ffffff" title="White" aria-label="White"></button>
                </div>
                <select id="bgColor" class="studio-select">
                  <option value="transparent">Transparent</option>
                  <option value="#fff5d0">Cream</option>
                  <option value="#a3c3f5">Pastel Blue</option>
                  <option value="#f8c8dc">Soft Pink</option>
                  <option value="#d8c8f0">Lavender</option>
                  <option value="#ffffff">White</option>
                </select>
              </div>
            </div>

            <!-- GROUP 4: TEXT -->
            <div class="tool-panel" data-panel="text" hidden>
              <div class="panel-header">
                <h3>Text Editor</h3>
                <span>Step 4 of 5</span>
              </div>

              <div class="tool-card">
                <label class="card-title" for="textInput">Caption Text</label>
                <input
                  type="text"
                  id="textInput"
                  placeholder="Write something cute..."
                >
              </div>

              <div class="tool-card">
                <h4>Style &amp; Position</h4>
                <div class="field-block">
                  <label class="sub-label" for="textColor">Text Color</label>
                  <div class="color-picker-row">
                    <input type="color" id="textColor" value="#364c74">
                    <span id="textColorHex" class="value-pill">#364c74</span>
                  </div>
                </div>

                <div class="field-block">
                  <div class="field-head">
                    <label class="sub-label" for="textSize">Text Size</label>
                    <strong id="textSizeValue" class="value-pill">32px</strong>
                  </div>
                  <input type="range" id="textSize" min="12" max="80" value="32">
                </div>

                <div class="field-block">
                  <label class="sub-label" for="textPosition">Text Position</label>
                  <select id="textPosition" class="studio-select">
                    <option value="top">Top</option>
                    <option value="center" selected>Center</option>
                    <option value="bottom">Bottom</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- GROUP 5: STICKERS -->
            <div class="tool-panel" data-panel="sticker" hidden>
              <div class="panel-header">
                <h3>Pixel Stickers</h3>
                <span>Step 5 of 5</span>
              </div>

              <div class="tool-card">
                <h4>Pick a Sticker <small>(drag on canvas)</small></h4>
                <div id="stickerGallery" class="sticker-gallery"></div>
              </div>

              <div class="tool-card">
                <div class="field-head">
                  <label class="sub-label" for="stickerSize">Sticker Size</label>
                  <strong id="stickerSizeValue" class="value-pill">80px</strong>
                </div>
                <input type="range" id="stickerSize" min="30" max="200" value="80">
                <button id="removeSticker" class="remove-sticker-btn" type="button">
                  Remove Selected Sticker
                </button>
              </div>
            </div>
          </div>

          <!-- RIGHT CANVAS WORKSPACE -->
          <div class="editor-workspace">
            <div class="canvas-heading">
              <h3>My Canvas ♡</h3>
              <span id="canvasStatus" class="canvas-status-pill">No photo uploaded</span>
            </div>

            <div class="canvas-stage">
              <div class="canvas-area" id="canvasArea">
                <div id="emptyCanvas">
                  <span class="empty-flower">✿</span>
                  <h3>Your canvas is waiting!</h3>
                  <p>Upload a photo to start creating.</p>
                  <label for="photoInput" class="canvas-upload-cta">Choose Photo</label>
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
            </div>

            <div class="canvas-footer">
              <span class="studio-mark">✦ MOSAIKKU STUDIO</span>
              <div class="canvas-actions">
                <button id="downloadPng" class="btn-outline" type="button" disabled>Download PNG ↓</button>
                <button id="saveToGallery" type="button">Save to My Gallery</button>
              </div>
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
      <p>Made with by MOSAIKKU</p>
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

            <div class="password-field" id="passwordFieldWrap">
              <input type="password" id="authPassword" placeholder="Password (min. 8 characters)" minlength="8" required>
              <button type="button" class="toggle-password-btn" id="toggleAuthPassword" aria-label="Show password">
                <svg class="icon-eye" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <svg class="icon-eye-off" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" hidden>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
            </div>

            <div class="forgot-row" id="forgotRow">
              <button type="button" id="forgotPasswordBtn" class="forgot-btn">Forgot password?</button>
            </div>

            <button type="submit" id="authSubmitBtn" class="primary-btn">Log In</button>
          </form>

          <p id="authMessage" class="auth-message"></p>

          <p class="auth-switch">
            <span id="authSwitchText">Don't have an account?</span>
            <button type="button" id="authSwitchBtn">Sign Up</button>
          </p>
        </div>

        <!-- Form Ubah Password Baru (muncul otomatis setelah klik link dari email) -->
        <div id="newPasswordWrap" hidden>
          <span class="eyebrow">✦ RESET PASSWORD ✦</span>
          <h3>Set New Password</h3>
          <p>Enter your new password below so you can log in again.</p>

          <form id="newPasswordForm" class="auth-form">
            <div class="password-field">
              <input type="password" id="newPasswordInput" placeholder="New password (min. 8 characters)" minlength="8" required>
              <button type="button" class="toggle-password-btn" id="toggleNewPassword" aria-label="Show password">
                <svg class="icon-eye" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <svg class="icon-eye-off" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" hidden>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
            </div>

            <div class="password-field">
              <input type="password" id="confirmPasswordInput" placeholder="Confirm new password" minlength="8" required>
              <button type="button" class="toggle-password-btn" id="toggleConfirmPassword" aria-label="Show password">
                <svg class="icon-eye" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <svg class="icon-eye-off" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" hidden>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
            </div>

            <button type="submit" id="newPasswordSubmitBtn" class="primary-btn">Update Password</button>
          </form>

          <p id="newPasswordMessage" class="auth-message"></p>
        </div>

        <div id="accountInfoWrap" hidden>
          <span class="eyebrow">✦ LOGGED IN ✦</span>
          <h3>My Account</h3>
          <p id="accountEmail" class="account-email"></p>
          <button type="button" id="logoutBtn" class="auth-logout">Log Out</button>
        </div>
      </div>
    </div>
`

const editor = initEditor()
initBgRemoval(editor)

let gallery = null

const auth = initAuth({
  onAuthChange: () => {
    if (gallery) gallery.loadGallery()
  }
})

gallery = initGallery({
  getCurrentUser: auth.getCurrentUser,
  openAuthModal: auth.openAuthModal,
  getOriginalImage: editor.getOriginalImage,
  getPixelCanvas: editor.getPixelCanvas,
  getPlacedStickers: editor.getPlacedStickers
})

gallery.loadGallery()
