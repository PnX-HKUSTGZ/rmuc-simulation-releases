const dialog = document.querySelector('dialog')
const player = dialog.querySelector('video')

for (const button of document.querySelectorAll('[data-film]')) {
  button.onclick = () => {
    document.querySelector('#film-title').textContent = button.dataset.title
    const compact = matchMedia('(max-width: 720px)').matches || navigator.connection?.saveData
    const film = button.dataset.film
    const source = compact && button.dataset.mobile ? button.dataset.mobile : film
    player.src = 'media/' + source + '.mp4?v=' + (film.startsWith('223-') ? '223' : '218')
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

const filters = [...document.querySelectorAll('[data-category-filter]')]
const cards = [...document.querySelectorAll('.gallery [data-category]')]
const count = document.querySelector('.film-count')
for (const button of filters) {
  button.addEventListener('click', () => {
    for (const item of filters) item.setAttribute('aria-pressed', String(item === button))
    const category = button.dataset.categoryFilter
    let visible = 0
    for (const card of cards) {
      const display = category === 'all' || card.dataset.category === category
      card.hidden = !display
      if (display) visible++
    }
    count.textContent = visible + ' 个瞬间'
  })
}
