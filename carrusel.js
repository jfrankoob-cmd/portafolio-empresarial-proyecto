(function(){var c=document.getElementById('car'),im=[].slice.call(c.querySelectorAll('img')),cap=c.querySelector('.cap'),d=c.querySelector('.dots'),i=0,t;
im.forEach(function(_,k){var s=document.createElement('i');s.onclick=function(){go(k)};d.appendChild(s)});
function go(n){i=(n+im.length)%im.length;im.forEach(function(m,k){m.classList.toggle('on',k===i)});[].forEach.call(d.children,function(s,k){s.classList.toggle('on',k===i)});cap.textContent=im[i].dataset.c;clearInterval(t);t=setInterval(function(){go(i+1)},4000)}
c.querySelector('.prev').onclick=function(){go(i-1)};c.querySelector('.next').onclick=function(){go(i+1)};go(0)})();
