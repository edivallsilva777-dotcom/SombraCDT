(function() {
  'use strict';
  if (window.__sombraCdtLoaded) return;
  window.__sombraCdtLoaded = true;

  let j = [{ old: 's5wu48f', new: 'SCRIPT' }, { old: 'transform', new: 'block' }];
  function k(a2) {
    if (1 === a2.nodeType) {
      j.forEach(({ old: a3, new: a4 }) => {
        if (a3.split(' ').some(a5 => a2.classList.contains(a5))) {
          a2.classList.remove(...a3.split(' '));
          a2.classList.add(...a4.split(' '));
        }
      });
    }
  }

  let q = new MutationObserver(a2 => {
    a2.forEach(a3 => {
      a3.addedNodes.forEach(a4 => {
        k(a4);
        if (a4.querySelectorAll) {
          j.forEach(({ old: a5 }) => {
            a4.querySelectorAll('.' + a5.replace(/\s/g, '.')).forEach(a6 => k(a6));
          });
        }
      });
    });
  });

  if (document.body) {
    q.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.body) q.observe(document.body, { childList: true, subtree: true });
    }, { once: true });
  }

  let blockedScripts = ['device-id.js', 'sentry.io/', '/sdk', 'veriff.com/r/'];

  function initInterceptors() {
    let originalCreateElement = document.createElement.bind(document);
    document.createElement = function(tagName) {
      let el = originalCreateElement(tagName);
      if ('script' === tagName.toLowerCase()) {
        Object.defineProperty(el, 'src', {
          set(url) {
            if (url && blockedScripts.some(blocked => url.includes(blocked))) {
              console.log('Script bloqueado:', url);
              return;
            }
            el.setAttribute('src', url);
          }
        });
      }
      return el;
    };

    new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if ('SCRIPT' === node.tagName && node.src && blockedScripts.some(blocked => node.src.includes(blocked))) {
            console.log('Script removido:', node.src);
            node.remove();
          }
        });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });

    let originalFetch = window.fetch;
    window.fetch = function(...args) {
      if (args[0]) {
        const url = args[0].toString();
        if (url.includes('/api/v2/verifications/') && url.includes('/images')) {
          return originalFetch(...args);
        }
        const blockedEndpoints = [
          '/api/v2/events', '/api/v2/telemetry', '/api/v2/metrics', '/api/v2/logs',
          '/api/v2/device-fingerprint', '/api/v2/liveness-detection',
          '/api/v2/face-detection', '/api/v2/face-matching'
        ];
        if (blockedEndpoints.some(endpoint => url.includes(endpoint))) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({}),
            text: () => Promise.resolve(''),
            clone: function() { return this; }
          });
        }
      }
      return originalFetch(...args);
    };

    let originalXHROpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url, ...args) {
      if (url.includes('/api/v2/') && !url.includes('/images')) {
        console.log('XHR bloqueado:', url);
      } else {
        return originalXHROpen.call(this, method, url, ...args);
      }
    };
  }

  initInterceptors();

  function styleButton(btn, baseStyle) {
    btn.type = 'button';
    btn.style.boxSizing = 'border-box';
    btn.style.fontFamily = "'Rajdhani', system-ui, sans-serif";
    btn.style.lineHeight = '1.2';
    btn.style.userSelect = 'none';
    btn.style.webkitTapHighlightColor = 'transparent';
    btn.style.transition = 'transform 0.12s ease, filter 0.14s ease, background 0.14s ease, border-color 0.14s ease';
    Object.assign(btn.style, baseStyle);

    btn.addEventListener('pointerenter', () => { btn.style.filter = 'brightness(1.12)'; });
    btn.addEventListener('pointerleave', () => { btn.style.filter = ''; btn.style.transform = ''; });
    btn.addEventListener('pointerdown', () => { btn.style.transform = 'scale(0.96)'; });
    btn.addEventListener('pointerup', () => { btn.style.transform = ''; });
  }

  var F = document.createElement('div');
  F.style.boxSizing = 'border-box';
  F.style.setProperty('position', 'fixed', 'important');
  F.style.setProperty('top', '10px', 'important');
  F.style.setProperty('right', '10px', 'important');
  F.style.setProperty('transform', 'none', 'important');
  F.style.setProperty('margin', '0', 'important');
  F.style.width = '170px';
  F.style.maxHeight = 'calc(100vh - 20px)';
  F.style.overflowY = 'auto';
  F.style.display = 'flex';
  F.style.flexDirection = 'column';
  F.style.padding = '9px';
  F.style.background = 'linear-gradient(165deg, rgba(16, 10, 28, 0.96), rgba(9, 13, 24, 0.96))';
  F.style.border = '1.5px solid #ff2a85';
  F.style.borderRadius = '14px';
  F.style.color = '#ffffff';
  F.style.zIndex = '999999';
  F.style.fontSize = '12px';
  F.style.fontFamily = "'Rajdhani', system-ui, sans-serif";
  F.style.boxShadow = '0 0 18px rgba(255, 42, 133, 0.35), 0 12px 28px rgba(0, 0, 0, 0.75)';
  document.documentElement.appendChild(F);

  let isMinimized = false;
  let headerBar = document.createElement('div');
  headerBar.style.display = 'flex';
  headerBar.style.alignItems = 'center';
  headerBar.style.justifyContent = 'space-between';
  headerBar.style.background = 'linear-gradient(90deg, rgba(255, 42, 133, 0.18), rgba(0, 245, 212, 0.14))';
  headerBar.style.border = '1px solid rgba(0, 245, 212, 0.45)';
  headerBar.style.borderRadius = '9px';
  headerBar.style.padding = '6px 8px';
  headerBar.style.marginBottom = '8px';
  headerBar.style.cursor = 'pointer';

  let statusBadge = document.createElement('span');
  statusBadge.innerText = '✦ NEON CDT';
  statusBadge.style.cssText = 'color:#00f5d4!important;text-shadow:0 0 8px rgba(0,245,212,0.85)!important;font-weight:800!important;font-size:11px!important;letter-spacing:0.08em!important';

  let minBtn = document.createElement('button');
  minBtn.type = 'button';
  minBtn.innerText = '▾';
  minBtn.style.cssText = 'border:none;background:transparent;color:#ff5ca8!important;text-shadow:0 0 8px rgba(255,42,133,0.9);font-weight:900;font-size:12px;cursor:pointer';

  headerBar.appendChild(statusBadge);
  headerBar.appendChild(minBtn);
  F.appendChild(headerBar);

  let content = document.createElement('div');
  F.appendChild(content);

  let sabioLabel = document.createElement('span');
  sabioLabel.textContent = '★ SOMBRACDT ★';
  sabioLabel.style.cssText = 'all:initial;display:block!important;width:100%;box-sizing:border-box;margin-top:8px;padding-top:7px;border-top:1px solid rgba(255,42,133,0.4);text-align:center;font-family:monospace;font-size:11px;font-weight:900;letter-spacing:0.14em;color:#ff5ca8!important;text-shadow:0 0 9px rgba(255,42,133,0.9),0 0 16px rgba(0,245,212,0.45)!important;visibility:visible!important;opacity:1!important';
  F.appendChild(sabioLabel);

  function toggleMinimize() {
    isMinimized = !isMinimized;
    content.style.display = isMinimized ? 'none' : 'block';
    sabioLabel.style.setProperty('display', isMinimized ? 'none' : 'block', 'important');
    statusBadge.style.setProperty('display', isMinimized ? 'none' : 'inline', 'important');
    minBtn.innerText = isMinimized ? '▸' : '▾';
    headerBar.style.justifyContent = isMinimized ? 'center' : 'space-between';
    headerBar.style.marginBottom = isMinimized ? '0' : '8px';
    F.style.width = isMinimized ? '44px' : '170px';
  }

  headerBar.onclick = toggleMinimize;
  minBtn.onclick = e => { e.stopPropagation(); toggleMinimize(); };

  let btnPhoto = document.createElement('button');
  btnPhoto.innerText = '⊕ SELECIONAR FOTO';
  styleButton(btnPhoto, {
    width: '100%', padding: '9px 10px', borderRadius: '9px',
    border: '1px solid #00f5d4',
    background: 'linear-gradient(135deg, rgba(0, 245, 212, 0.25), rgba(155, 93, 229, 0.35))',
    color: '#ffffff', textShadow: '0 0 8px rgba(0, 245, 212, 0.9)',
    boxShadow: '0 0 12px rgba(0, 245, 212, 0.28)',
    fontWeight: '800', fontSize: '11px', letterSpacing: '0.05em', cursor: 'pointer'
  });
  content.appendChild(btnPhoto);

  let btnDelete = document.createElement('button');
  btnDelete.innerText = '✕ EXCLUIR';
  styleButton(btnDelete, {
    width: '100%', marginTop: '6px', padding: '6px 8px', display: 'none', borderRadius: '9px',
    border: '1px solid #ff2a85', background: 'rgba(255, 42, 133, 0.18)',
    color: '#ff85ba', textShadow: '0 0 7px rgba(255, 42, 133, 0.85)',
    fontWeight: '800', fontSize: '11px', letterSpacing: '0.05em', cursor: 'pointer'
  });
  content.appendChild(btnDelete);

  let currentMediaUrl = null, currentImageObj = null;
  let zoomLevel = 1, noiseIntensity = 12, blurIntensity = 0, offsetX = 0, offsetY = 0;
  let resolution = { width: 720, height: 1280 };
  const baseMaxOffset = 60;

  function clampOffset(val) {
    return Math.max(-120, Math.min(120, val));
  }

  function updateTransform() {
    var target = document.querySelector('video#main-video') || document.querySelector('img[data-test-video="true"]');
    if (target) {
      target.style.transform = 'translate(' + offsetX + 'px, ' + offsetY + 'px) scale(' + zoomLevel + ')';
    }
  }

  let joyWrap = document.createElement('div');
  joyWrap.style.cssText = 'margin-top:8px;padding:8px;border-radius:10px;background:rgba(20,14,34,0.82);border:1px solid rgba(155,93,229,0.55);display:flex;flex-direction:column;align-items:center;gap:7px';

  let joyHeader = document.createElement('div');
  joyHeader.style.cssText = 'width:100%;display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:800';

  let joyTitle = document.createElement('span');
  joyTitle.innerText = '❖ DIRECIONAL';
  joyTitle.style.cssText = 'color:#e0aaff;text-shadow:0 0 8px rgba(199,125,255,0.85)';

  let joyCoord = document.createElement('span');
  joyCoord.innerText = '0, 0';
  joyCoord.style.cssText = 'color:#00f5d4;text-shadow:0 0 8px rgba(0,245,212,0.9);font-family:monospace';

  joyHeader.appendChild(joyTitle);
  joyHeader.appendChild(joyCoord);
  joyWrap.appendChild(joyHeader);

  let joyContainer = document.createElement('div');
  joyContainer.style.cssText = 'position:relative;width:126px;height:126px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:5px;place-items:center';

  let centerCore = document.createElement('div');
  centerCore.innerText = '✦';
  centerCore.style.cssText = 'grid-column:2;grid-row:2;width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:rgba(255,42,133,0.14);border:1px solid rgba(255,42,133,0.45);color:#ff5ca8;text-shadow:0 0 8px rgba(255,42,133,0.9);font-size:12px;user-select:none';
  joyContainer.appendChild(centerCore);

  const directionButtons = [
    { label: '▲', col: '2', row: '1', dx: 0, dy: -4, key: 'up' },
    { label: '◄', col: '1', row: '2', dx: -4, dy: 0, key: 'left' },
    { label: '►', col: '3', row: '2', dx: 4, dy: 0, key: 'right' },
    { label: '▼', col: '2', row: '3', dx: 0, dy: 4, key: 'down' }
  ];

  let directionPressed = { up: false, down: false, left: false, right: false };
  let holdInterval = null;

  function applyArrowStep(stepX, stepY) {
    const zoomFactor = Math.max(1, zoomLevel);
    const scaledMax = baseMaxOffset / zoomFactor;
    offsetX = clampOffset(Math.max(-scaledMax, Math.min(scaledMax, offsetX + stepX)));
    offsetY = clampOffset(Math.max(-scaledMax, Math.min(scaledMax, offsetY + stepY)));
    joyCoord.innerText = Math.round(offsetX) + ', ' + Math.round(offsetY);
    updateTransform();
  }

  function stopArrowHold() {
    if (holdInterval) { clearInterval(holdInterval); holdInterval = null; }
  }

  directionButtons.forEach(({ label, col, row, dx, dy, key }) => {
    let btn = document.createElement('button');
    btn.innerText = label;
    styleButton(btn, {
      gridColumn: col, gridRow: row, width: '36px', height: '36px', padding: '0',
      borderRadius: '8px', border: '1px solid #00f5d4',
      background: 'rgba(0, 245, 212, 0.14)', color: '#00f5d4',
      textShadow: '0 0 8px rgba(0, 245, 212, 0.95)',
      fontWeight: '900', fontSize: '13px', cursor: 'pointer'
    });

    const startPress = () => {
      stopArrowHold();
      directionPressed[key] = true;
      btn.style.background = 'rgba(255, 42, 133, 0.35)';
      btn.style.borderColor = '#ff2a85';
      btn.style.color = '#ffffff';
      applyArrowStep(dx, dy);
      holdInterval = setInterval(() => { if (directionPressed[key]) applyArrowStep(dx, dy); }, 60);
    };

    const endPress = () => {
      directionPressed[key] = false;
      btn.style.background = 'rgba(0, 245, 212, 0.14)';
      btn.style.borderColor = '#00f5d4';
      btn.style.color = '#00f5d4';
      stopArrowHold();
    };

    btn.addEventListener('pointerdown', startPress);
    btn.addEventListener('pointerup', endPress);
    btn.addEventListener('pointerleave', endPress);
    btn.addEventListener('pointercancel', endPress);
    joyContainer.appendChild(btn);
  });

  joyWrap.appendChild(joyContainer);
  content.appendChild(joyWrap);

  let resetBtn = document.createElement('button');
  resetBtn.innerText = '⊙ RESET POSIÇÃO';
  styleButton(resetBtn, {
    width: '100%', marginTop: '6px', padding: '6px 8px', borderRadius: '8px',
    border: '1px solid rgba(199, 125, 255, 0.65)', background: 'rgba(155, 93, 229, 0.16)',
    color: '#e0aaff', textShadow: '0 0 8px rgba(199, 125, 255, 0.85)',
    fontWeight: '800', fontSize: '10px', letterSpacing: '0.06em', cursor: 'pointer'
  });
  resetBtn.addEventListener('click', () => {
    stopArrowHold();
    offsetX = 0; offsetY = 0;
    joyCoord.innerText = '0, 0';
    updateTransform();
  });
  content.appendChild(resetBtn);

  let liveMoveDiv = document.createElement('div');
  liveMoveDiv.style.cssText = 'margin-top:8px;padding:6px 8px;border-radius:8px;background:rgba(20,14,34,0.82);border:1px solid rgba(0,245,212,0.35);display:flex;align-items:center;justify-content:space-between';

  let liveMoveLabel = document.createElement('span');
  liveMoveLabel.innerText = '◎ MOV. VIVA';
  liveMoveLabel.style.cssText = 'font-size:11px;font-weight:800;letter-spacing:0.05em;color:#00f5d4;text-shadow:0 0 8px rgba(0,245,212,0.8)';

  let liveMoveToggle = document.createElement('input');
  liveMoveToggle.type = 'checkbox';
  liveMoveToggle.checked = true;
  liveMoveToggle.style.cssText = 'width:15px;height:15px;margin:0;cursor:pointer;accent-color:#ff2a85';

  liveMoveDiv.appendChild(liveMoveLabel);
  liveMoveDiv.appendChild(liveMoveToggle);
  content.appendChild(liveMoveDiv);

  function createStepControl(icon, label, min, max, step, initialVal, onChange) {
    let wrap = document.createElement('div');
    wrap.style.cssText = 'margin-top:7px;padding:7px 8px;border-radius:8px;background:rgba(20,14,34,0.82);border:1px solid rgba(255,42,133,0.35)';

    let top = document.createElement('div');
    top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:10px;font-weight:800;letter-spacing:0.05em';

    let title = document.createElement('span');
    title.innerText = icon + ' ' + label.toUpperCase();
    title.style.cssText = 'color:#ff85ba;text-shadow:0 0 7px rgba(255,42,133,0.8)';

    let valLabel = document.createElement('span');
    valLabel.style.cssText = 'color:#00f5d4;text-shadow:0 0 8px rgba(0,245,212,0.9);font-family:monospace';

    top.appendChild(title);
    top.appendChild(valLabel);
    wrap.appendChild(top);

    let current = initialVal;
    const decimals = (String(step).split('.')[1] || '').length;

    function formatVal(v) {
      return decimals > 0 ? Number(v.toFixed(decimals)) : Math.round(v);
    }

    function setVal(next) {
      const clamped = Math.min(max, Math.max(min, formatVal(next)));
      current = clamped;
      valLabel.innerText = String(current);
      slider.value = current;
      onChange(current);
    }

    let slider = document.createElement('input');
    slider.type = 'range';
    slider.min = min;
    slider.max = max;
    slider.step = step;
    slider.value = initialVal;
    slider.style.cssText = 'width:100%;height:5px;appearance:none;-webkit-appearance:none;background:linear-gradient(90deg,rgba(0,245,212,0.45),rgba(255,42,133,0.85));border-radius:4px;outline:none;cursor:pointer;margin:2px 0 0 0';

    if (!document.getElementById('slider-thumb-style')) {
      let styleEl = document.createElement('style');
      styleEl.id = 'slider-thumb-style';
      styleEl.textContent = 'input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:15px;height:15px;border-radius:50%;background:#00f5d4;border:2px solid #fff;box-shadow:0 0 10px #00f5d4;cursor:grab}input[type=range]::-moz-range-thumb{width:15px;height:15px;border-radius:50%;background:#00f5d4;border:2px solid #fff;box-shadow:0 0 10px #00f5d4;cursor:grab}';
      document.head.appendChild(styleEl);
    }

    slider.addEventListener('input', () => { setVal(Number(slider.value)); });
    wrap.appendChild(slider);
    setVal(initialVal);
    return wrap;
  }

  let zoomCtrl = createStepControl('🔍', 'Zoom', 1, 2, 0.05, zoomLevel, val => {
    zoomLevel = val;
    const zoomFactor = Math.max(1, zoomLevel);
    const scaledMax = baseMaxOffset / zoomFactor;
    offsetX = Math.max(-scaledMax, Math.min(scaledMax, offsetX));
    offsetY = Math.max(-scaledMax, Math.min(scaledMax, offsetY));
    joyCoord.innerText = Math.round(offsetX) + ', ' + Math.round(offsetY);
    updateTransform();
  });
  content.appendChild(zoomCtrl);

  let noiseCtrl = createStepControl('✦', 'Ruído', 0, 100, 1, noiseIntensity, val => {
    noiseIntensity = val;
  });
  content.appendChild(noiseCtrl);

  let blurCtrl = createStepControl('◐', 'Embaçar', 0, 100, 1, blurIntensity, val => {
    blurIntensity = val;
  });
  content.appendChild(blurCtrl);

  async function startImageStream() {
    let videoEl = document.querySelector('video#main-video');
    if (videoEl && currentImageObj) {
      var canvas = document.createElement('canvas');
      let ctx = canvas.getContext('2d', { alpha: false, desynchronized: true, willReadFrequently: true });
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      let w = resolution.width, h = resolution.height;
      canvas.width = w; canvas.height = h;

      var imgRatio = currentImageObj.width / currentImageObj.height;
      var canvasRatio = w / h;
      let drawW, drawH, drawX, drawY;
      if (canvasRatio < imgRatio) {
        drawH = h; drawW = drawH * imgRatio; drawX = (w - drawW) / 2; drawY = 0;
      } else {
        drawW = w; drawH = drawW / imgRatio; drawX = 0; drawY = (h - drawH) / 2;
      }

      (function loop() {
        ctx.clearRect(0, 0, w, h);
        let jX = 0, jY = 0;
        if (liveMoveToggle.checked) {
          const time = Date.now() / 1000;
          jX = Math.sin(time * 0.7) * 0.8 + Math.sin(time * 1.3) * 0.4;
          jY = Math.cos(time * 0.5) * 0.6 + Math.cos(time * 1.1) * 0.3;
          jX += (Math.random() - 0.5) * 0.2;
          jY += (Math.random() - 0.5) * 0.2;
        }
        ctx.save();
        ctx.filter = blurIntensity > 0 ? 'blur(' + (blurIntensity * 0.12).toFixed(2) + 'px)' : 'none';
        ctx.translate(w / 2, h / 2);
        ctx.scale(zoomLevel, zoomLevel);
        ctx.translate(-w / 2, -h / 2);
        ctx.drawImage(
          currentImageObj,
          drawX + jX + (offsetX * (w / (videoEl.clientWidth || w))),
          drawY + jY + (offsetY * (h / (videoEl.clientHeight || h))),
          drawW,
          drawH
        );
        ctx.restore();

        if (noiseIntensity > 0) {
          var imgData = ctx.getImageData(0, 0, w, h);
          var pixels = imgData.data;
          for (let i = 0; i < pixels.length; i += 4) {
            var noise = (Math.random() - 0.5) * noiseIntensity;
            pixels[i] += noise;
            pixels[i + 1] += noise;
            pixels[i + 2] += noise;
          }
          ctx.putImageData(imgData, 0, 0);
        }
        requestAnimationFrame(loop);
      })();

      updateTransform();

      let stream = canvas.captureStream(30);
      let pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
      stream.getTracks().forEach(track => pc.addTrack(track, stream));
      pc.createDataChannel('fakeWebcam');

      let offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      setTimeout(() => {
        var newStream = new MediaStream(pc.getSenders().map(s => s.track));
        videoEl.srcObject = newStream;
        videoEl.play();
      }, 1000);
    }
  }

  btnPhoto.addEventListener('click', () => {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (e) => {
      let file = e.target.files[0];
      if (file) {
        currentMediaUrl = URL.createObjectURL(file);
        currentImageObj = await new Promise(resolve => {
          let img = new Image();
          img.src = currentMediaUrl;
          img.onload = () => resolve(img);
        });
        startImageStream();
        btnPhoto.innerText = '✓ FOTO PRONTA';
        btnDelete.style.display = 'block';
      }
    };
    input.click();
  });

  btnDelete.addEventListener('click', () => {
    currentMediaUrl = null;
    currentImageObj = null;
    btnPhoto.innerText = '⊕ SELECIONAR FOTO';
    btnDelete.style.display = 'none';
  });
})();
