import { supabase } from '../supabase.js'
import { createExportCanvas } from '../utils/imageHelper.js'

export function initGallery({
  getCurrentUser,
  openAuthModal,
  getOriginalImage,
  getPixelCanvas,
  getPlacedStickers
}) {
  const galleryGrid = document.querySelector('#galleryGrid')
  const saveToGalleryBtn = document.querySelector('#saveToGallery')

  let savedCreations = []

  function renderGallery() {
    const currentUser = getCurrentUser()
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

  async function loadGallery() {
    const currentUser = getCurrentUser()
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
    if (!getOriginalImage()) {
      alert('Please upload a photo first!')
      return
    }

    const currentUser = getCurrentUser()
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
      const exportCanvas = createExportCanvas(getPixelCanvas(), getPlacedStickers())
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

  saveToGalleryBtn.addEventListener('click', saveToGallery)

  return { loadGallery }
}
