const background = document.querySelector('#backdrop')
const motion = document.querySelector('#motion')
const dialog = document.querySelector('dialog')
const player = dialog.querySelector('video')
let resumeBackground = false

function syncMotion() {
  motion.hidden = false
  motion.textContent = background.paused ? '▶' : 'Ⅱ'
  motion.setAttribute('aria-label', background.paused ? '播放背景视频' : '暂停背景视频')
}

background.addEventListener('play', syncMotion)
background.addEventListener('pause', syncMotion)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  background.src = 'media/hero.mp4'
  background.play().catch(syncMotion)
}
motion.onclick = () => background.paused ? background.play() : background.pause()

for (const button of document.querySelectorAll('[data-film]')) {
  button.onclick = () => {
    resumeBackground = !background.paused
    background.pause()
    document.querySelector('#film-title').textContent = button.dataset.title
    const compact = matchMedia('(max-width: 720px)').matches || navigator.connection?.saveData
    const film = button.dataset.film
    const source = film === 'trailer' && compact ? 'trailer-mobile' : film
    player.src = 'media/' + source + '.mp4'
    dialog.showModal()
    player.play().catch(() => player.focus())
  }
}
dialog.querySelector('button').onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target === dialog) dialog.close()
}
dialog.onclose = () => {
  player.pause()
  player.removeAttribute('src')
  player.load()
  if (resumeBackground) background.play().catch(syncMotion)
}
