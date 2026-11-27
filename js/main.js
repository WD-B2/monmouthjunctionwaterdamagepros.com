(function(){
var b=document.getElementById('burger'),d=document.getElementById('drawer'),c=document.getElementById('drawerclose');
if(!b||!d)return;
var root=document.documentElement;
function open(){d.classList.add('open');root.classList.add('menu-open');b.setAttribute('aria-expanded','true');}
function close(){d.classList.remove('open');root.classList.remove('menu-open');b.setAttribute('aria-expanded','false');}
b.addEventListener('click',open);if(c)c.addEventListener('click',close);
d.addEventListener('click',function(e){if(e.target.tagName==='A')close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
window.addEventListener('resize',function(){if(window.innerWidth>768)close();});
})();
