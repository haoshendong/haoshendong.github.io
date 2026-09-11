const canvas = document.querySelector('#starfield');
const ctx = canvas.getContext('2d');
let stars = [];
function resize(){ canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0); stars = Array.from({length: Math.min(180, Math.floor(innerWidth / 7))}, () => ({x: Math.random()*innerWidth,y: Math.random()*innerHeight,r: Math.random()*1.2+.15,a: Math.random()*.65+.1,s: Math.random()*.25+.03})); }
function draw(){ ctx.clearRect(0,0,innerWidth,innerHeight); stars.forEach(star => { star.a += star.s * .01; const alpha = .25 + Math.abs(Math.sin(star.a))*.5; ctx.fillStyle = `rgba(181,244,239,${alpha})`; ctx.beginPath(); ctx.arc(star.x,star.y,star.r,0,Math.PI*2); ctx.fill(); }); requestAnimationFrame(draw); }
addEventListener('resize', resize); resize(); draw();
