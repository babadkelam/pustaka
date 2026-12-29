// Pustaka Babad Kelam: cari + saring di indeks, saring klaim, salin kutipan. Tanpa pustaka luar.
(function(){
  var q=function(s){return document.querySelector(s)},qa=function(s){return [].slice.call(document.querySelectorAll(s))};
  // indeks
  var cari=q('#cari');
  if(cari){
    var sel=qa('[data-saring]');
    var jalan=function(){
      var k=cari.value.toLowerCase().trim();
      qa('#daftar .kartu').forEach(function(c){
        var ok=!k||c.dataset.cari.indexOf(k)>=0;
        sel.forEach(function(s){ if(s.value){ ok=ok&&(c.dataset[s.dataset.saring]||'').split('|').indexOf(s.value)>=0; } });
        c.classList.toggle('sembunyi',!ok);
      });
    };
    cari.addEventListener('input',jalan); sel.forEach(function(s){s.addEventListener('change',jalan)});
  }
  // klaim
  var fb=q('#f-bab'),fs=q('#f-src'),ft=q('#f-teks'),hit=q('#f-hit');
  if(fb){
    var saring=function(){
      var n=0,k=ft.value.toLowerCase().trim();
      qa('table.klaim tbody tr:not(.pisah)').forEach(function(r){
        var ok=(!fb.value||r.dataset.bab===fb.value)&&(!fs.value||r.dataset.sumber.split(' ').indexOf(fs.value)>=0)&&(!k||r.textContent.toLowerCase().indexOf(k)>=0);
        r.classList.toggle('sembunyi',!ok); if(ok)n++;
      });
      qa('table.klaim tr.pisah').forEach(function(p){var s=p.nextElementSibling,ada=false;while(s&&!s.classList.contains('pisah')){if(!s.classList.contains('sembunyi')){ada=true;break}s=s.nextElementSibling}p.classList.toggle('sembunyi',!ada)});
      hit.textContent=n+' / '+qa('table.klaim tbody tr:not(.pisah)').length;
    };
    [fb,fs].forEach(function(x){x.addEventListener('change',saring)}); ft.addEventListener('input',saring); saring();
  }
  // salin kutipan
  qa('[data-salin]').forEach(function(b){
    b.addEventListener('click',function(){
      var asal=b.textContent,t=b.dataset.salin,ok=function(){b.textContent=b.dataset.ok;setTimeout(function(){b.textContent=asal},1500)};
      if(navigator.clipboard){navigator.clipboard.writeText(t).then(ok,ok)}else{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();ok()}
    });
  });
// formulir koreksi -> email kanal (mailto, tanpa server)
  qa('form.koreksi').forEach(function(f){
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var en=f.dataset.bahasa==='en',v=function(n){return (f.elements[n].value||'').trim()};
      var subj=(en?'Pustaka correction ':'Koreksi Pustaka ')+f.dataset.ep;
      var body=(en?'Video: ':'Video: ')+f.dataset.ep+' - '+f.dataset.judul+'\n'+
        (en?'Page: ':'Halaman: ')+location.href+'\n\n'+
        (en?'Section or minute: ':'Bagian atau menit: ')+v('bagian')+'\n\n'+
        (en?'Proposed correction:\n':'Koreksi yang diusulkan:\n')+v('usul')+'\n\n'+
        (en?'Supporting source:\n':'Sumber pendukung:\n')+v('sumber')+'\n\n'+
        (en?'Name to credit: ':'Nama untuk dicantumkan: ')+v('nama');
      location.href='mailto:babadkelam@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
    });
  });
})();
