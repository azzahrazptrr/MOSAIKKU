import { removeBackground } from '@imgly/background-removal'

export function initBgRemoval({ setOriginalImage, drawPixelArt }) {
  const photoInput = document.querySelector('#photoInput')
  const removeBgBtn = document.querySelector('#removeBgBtn')
  const bgStatus = document.querySelector('#bgStatus')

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
        setOriginalImage(processedImage)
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
}
