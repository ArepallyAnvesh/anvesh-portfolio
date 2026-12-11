(function(){
  // resume tabs
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  function show(tab){
    tabs.forEach(function(t){
      var on=t===tab;
      t.setAttribute('aria-selected',on?'true':'false');
      document.getElementById(t.getAttribute('aria-controls')).hidden=!on;
    });
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){show(t)});
    t.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowDown'||e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];
      if(e.key==='ArrowUp'||e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
      if(n){e.preventDefault();n.focus();show(n)}
    });
  });

  // copy helpers
  function copyText(text,btn){
    var done=function(){var o=btn.textContent;btn.textContent='Copied';setTimeout(function(){btn.textContent=o},1500)};
    try{
      navigator.clipboard.writeText(text).then(done,function(){fallback()});
    }catch(e){fallback()}
    function fallback(){
      var el=btn.parentNode.querySelector('.val,pre');
      if(el){var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r)}
    }
  }
  [].forEach.call(document.querySelectorAll('[data-copy]'),function(b){
    b.addEventListener('click',function(){copyText(b.getAttribute('data-copy'),b)});
  });

  // contact form
  var form=document.getElementById('contact-form');
  var out=document.getElementById('out');
  var outText=document.getElementById('out-text');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(form);
    var text='Subject: '+d.get('subject')+'\n\nFrom: '+d.get('name')+' ('+d.get('email')+(d.get('phone')?', '+d.get('phone'):'')+')\n\n'+d.get('msg');
    outText.textContent=text;
    out.hidden=false;
  });
  document.getElementById('out-copy').addEventListener('click',function(){
    copyText(outText.textContent,this);
  });
})();
