/* Shaqra only: the second arch follows the first, and the salt pan */
(function(){
'use strict';
var d=document;
var h=d.querySelector('.hero'),s=h&&h.querySelectorAll('.sl2 img');
if(s&&s.length&&window.MutationObserver){var dots=[].slice.call(h.querySelectorAll('.dots button')),t=0;
 var go=function(){dots.forEach(function(b,n){if(b.hasAttribute('aria-current')&&s[n])[].forEach.call(s,function(x,k){x.classList.toggle('on',k===n)})})};
 var mo=new MutationObserver(function(){clearTimeout(t);t=setTimeout(go,650)});
 dots.forEach(function(b){mo.observe(b,{attributes:true,attributeFilter:['aria-current']})})}
var w=d.getElementById('salt');
if(w){var T=JSON.parse(w.dataset.t),r=d.getElementById('salt-r'),o=w.querySelector('.step'),g=w.querySelectorAll('[data-s]');
 r.addEventListener('input',function(){var n=+r.value;[].forEach.call(g,function(x){x.classList.toggle('on',+x.dataset.s===n)});o.firstChild.textContent=T[n][0];o.lastChild.textContent=T[n][1]})}
})();
