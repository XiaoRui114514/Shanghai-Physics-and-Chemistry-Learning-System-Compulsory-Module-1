// Only the Cloudflare build enables accounts. The file and static versions stay local.
;(function () {
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return
  if (!document.querySelector('meta[name="science-cloud"]')) return
  const entry = document.createElement('span')
  window.accountEntry = entry
  $('.settings').before(entry)
  const project = ({ logs, errors, cards }) => ({ ...fresh(), logs, errors, cards })
  const local = () => {
    const { logs, errors, cards, theme, ...rest } = S
    return rest
  }
  let incoming
  window.scienceCloud = LearningCloud.start({
    app: 'science', mount: entry,
    getData: () => project(S),
    defaults: fresh,
    isEmpty: (data) => !Object.keys(data.logs).length && !Object.keys(data.cards).length,
    subscribe(fn) { window.scienceSaved = fn },
    setData(data) { incoming = project(validate(data)) },
    localExtras: {
      read: local,
      apply(extras) {
        const { logs, errors, cards } = incoming
        const next = { ...fresh(), ...extras, logs, errors, cards, theme: S.theme }
        localStorage.setItem(key, JSON.stringify(next))
        S = next
        showKnown = false
        go('home')
      },
    },
  })
})()
