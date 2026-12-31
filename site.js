const menu = document.querySelector('#menu')
function toggle(open) {
  menu.setAttribute('aria-expanded',open)
  menu.textContent = open ? 'Close' : 'Menu'
}
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true')
const slide = document.querySelector('#slide'), viewer = document.querySelector('dialog')
const photos = [...document.querySelectorAll('.gallery img, .microgrid img')]
const featured = [
  ['bee','Penstemon smallii','Bumblebee visiting purple Penstemon smallii flowers'],
  ['GlacierMist','Glacier National Park','Morning mist over a mountain valley'],
  ['white','Penstemon hirsutus','White Penstemon hirsutus flowers'],
  ['monkeyflower','Monkeyflower','Yellow monkeyflower with red spots in its throat']
]
if (slide) {
  for (const [name] of featured.slice(1)) {
    const image = new Image()
    image.src = 'assets/'+name+'.webp'
  }
}
let index = 0
function show(i){
  const total = slide ? featured.length : photos.length
  index = (i+total)%total
  if(slide){
    const [name,label,alt] = featured[index]
    slide.src = 'assets/'+name+'.webp'
    slide.alt = alt
    document.querySelector('#caption').textContent = label
    document.querySelector('#count').textContent = '0'+(index+1)
    document.querySelector('.track').style.setProperty('--progress',(index+1)*25+'%')
  } else {
    const photo = photos[index], full = viewer.querySelector('img')
    full.src = photo.src
    full.alt = viewer.querySelector('span').textContent = photo.alt
  }
}
photos.forEach((photo,i)=>photo.parentNode.onclick=()=>{show(i);viewer.showModal()})
if(viewer) viewer.querySelector('.close').onclick=()=>viewer.close()
if(viewer || slide){
  document.querySelector('.next').onclick=()=>show(index+1)
  document.querySelector('.prev').onclick=()=>show(index-1)
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') toggle(false)
  if(viewer?.open || (slide && slide.getBoundingClientRect().bottom>0)){
    if(e.key==='ArrowLeft') show(index-1)
    if(e.key==='ArrowRight') show(index+1)
  }
})
