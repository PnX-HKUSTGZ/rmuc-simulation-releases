const dialog = document.querySelector('dialog')
const player = dialog.querySelector('video')

for (const button of document.querySelectorAll('[data-film]')) {
  button.onclick = () => {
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
}
