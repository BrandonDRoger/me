// l'API presse-papiers peut être refusée (iframe, vieux navigateur) : on retombe sur execCommand
function fallbackCopy(value) {
  const area = document.createElement('textarea')
  area.value = value
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.append(area)
  area.select()
  document.execCommand('copy')
  area.remove()
}

function copyText(value) {
  if (!navigator.clipboard) {
    fallbackCopy(value)
    return Promise.resolve()
  }
  return navigator.clipboard.writeText(value).catch(() => fallbackCopy(value))
}

export default copyText
