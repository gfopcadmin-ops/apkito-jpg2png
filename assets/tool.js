(function(){
  const L = CFG.labels || {};
  const m = boot();
  m.innerHTML = `<div class="card">
    <div class="drop" id="drop"><b>🔄 ${esc(L.pick||'')}</b>${esc(L.pickHint||'')}</div>
    <div class="note" id="name"></div>
  </div>
  <div class="card">
    <div class="preview" id="prev"><span class="note">${esc(L.wait||'')}</span></div>
    <div class="stat" style="margin-top:11px"><div class="tile"><b id="dim">—</b><span>${esc(L.dimensions||'')}</span></div><div class="tile"><b id="oldS">—</b><span>JPG</span></div><div class="tile"><b id="newS">—</b><span>PNG</span></div></div>
    <button class="btn grad" id="dl" disabled style="margin-top:11px">${esc(L.savePng||'')}</button>
    <div class="err" id="err"></div>
  </div>`;
  let state = null;
  function accept(img, name, size){
    const w = img.naturalWidth||img.width, h = img.naturalHeight||img.height;
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); c.drawImage(img, 0, 0);
    state = {cv, name, w, h, oldSize: size};
    cv.toBlob(function(b){
      if(!b){ $('#err').style.display='block'; $('#err').textContent=T('err'); return; }
      state.blob = b; $('#name').textContent = name + ' · ' + bytes(size); $('#dim').textContent = w + '×' + h; $('#oldS').textContent = bytes(size); $('#newS').textContent = bytes(b.size);
      const prev = $('#prev'); prev.innerHTML = ''; const im = new Image(); im.src = URL.createObjectURL(b); im.style.maxHeight = '210px'; prev.appendChild(im);
      $('#dl').disabled = false; $('#err').style.display='none';
    }, 'image/png');
  }
  $('#drop').onclick = function(){ pickFiles('image/jpeg,image/jpg,image/*', false).then(function(fs){ if(!fs.length) return; const f = fs[0]; readImage(f).then(img => accept(img, f.name, f.size)).catch(()=>toast(T('err'))); }); };
  $('#dl').onclick = function(){ if(state && state.blob) saveBlob(state.blob, (state.name||'imagem').replace(/\.[^.]+$/, '') + '.png'); };
  if(isDemo()){ const cv = sampleCanvas(1200, 800, 'JPG → PNG'); cv.toBlob(function(b){ readImage(b).then(img => accept(img, 'foto.jpg', b.size)); }, 'image/jpeg', 0.9); }
})();
