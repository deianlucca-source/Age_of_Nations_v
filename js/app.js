const m=document.getElementById('menu');
const s=document.getElementById('select');
const g=document.getElementById('game');
play.onclick=()=>{m.classList.remove('active');s.classList.add('active');}
start.onclick=()=>{s.classList.remove('active');g.classList.add('active');}
