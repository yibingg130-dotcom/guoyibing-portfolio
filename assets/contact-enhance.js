/* Contact 增强脚本：复制按钮 + 微信二维码（等 React 渲染完成后挂载） */
(function () {
  'use strict'

  var BASE = '/guoyibing-portfolio'
  var COPY_ICON = BASE + '/media/copy-icon.png'
  var QR_IMG = BASE + '/media/wechat-qr.png'

  function copyText(text, btn) {
    window.__lastCopied = text
    // 先给反馈，避免剪贴板权限/异步 Promise 阻塞时按钮无响应
    if (btn) {
      btn.classList.add('is-copied')
      btn.textContent = '已复制'
      setTimeout(function () {
        btn.classList.remove('is-copied')
        btn.innerHTML = '<img src="' + COPY_ICON + '" alt="" width="15" height="15">'
      }, 1400)
    }
    function fallback() {
      var ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try { document.execCommand('copy') } catch (e) { /* ignore */ }
      document.body.removeChild(ta)
    }
    if (navigator.clipboard && window.isSecureContext !== false) {
      try {
        navigator.clipboard.writeText(text).catch(fallback)
      } catch (e) {
        fallback()
      }
    } else {
      fallback()
    }
  }

  function init() {
    var cardsBox = document.querySelector('.contact__cards')
    if (!cardsBox) return false
    if (cardsBox.dataset.enhanced === '1') return true
    cardsBox.dataset.enhanced = '1'

    var cards = cardsBox.querySelectorAll('.contact-card')
    cards.forEach(function (card) {
      var value = card.querySelector('strong')
      var label = card.querySelector('.contact-card__label')
      if (!value) return
      var btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'contact-copy'
      btn.setAttribute('aria-label', '复制' + (label ? label.textContent.replace(/[^一-龥A-Za-z]/g, '') : '联系方式'))
      btn.innerHTML = '<img src="' + COPY_ICON + '" alt="" width="15" height="15">'
      btn.addEventListener('click', function (e) {
        e.preventDefault()
        e.stopPropagation()
        copyText(value.textContent.trim(), btn)
      })
      card.appendChild(btn)
    })

    // 微信二维码放在三张卡片下方
    var qr = document.createElement('div')
    qr.className = 'contact-qr'
    qr.innerHTML = '<img src="' + QR_IMG + '" alt="微信二维码">'
    cardsBox.insertAdjacentElement('afterend', qr)
    return true
  }

  var tries = 0
  var timer = setInterval(function () {
    if (init() || ++tries > 200) clearInterval(timer)
  }, 100)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
