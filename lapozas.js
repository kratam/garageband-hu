const pages=[...document.querySelectorAll('.slidePage')]
const select=document.querySelector('select')
const prev=document.querySelector('#prev'),next=document.querySelector('#next')
let index
function show(){
 index=Math.max(0,Math.min(pages.length-1,Number.parseInt(location.hash.slice(1),10)-1||0))
 pages.forEach((p,i)=>{
  p.hidden=i!==index
  if(p.hidden)p.querySelector('video')?.pause()
 })
 select.selectedIndex=index
 prev.disabled=index===0
 next.disabled=index===pages.length-1
}
function move(i){
 if(i<0||i>=pages.length)return
 history.replaceState(null,'','#'+(i+1))
 show()
}
prev.onclick=()=>move(index-1)
next.onclick=()=>move(index+1)
select.onchange=()=>move(select.selectedIndex)
addEventListener('keydown',e=>{
 if(e.target.matches('select,video')||e.metaKey||e.altKey||e.ctrlKey)return
 if(e.key==='ArrowRight')move(index+1)
 if(e.key==='ArrowLeft')move(index-1)
})
addEventListener('hashchange',show)
show()
let startTouch
addEventListener('touchstart',e=>{
 startTouch=e.touches.length===1 && e.target.closest('figure') ? e.touches[0]:null
},{passive:true})
addEventListener('touchend',e=>{
 if(!startTouch||e.touches.length||window.visualViewport?.scale>1)return
 const dx=e.changedTouches[0].clientX-startTouch.clientX
 const dy=e.changedTouches[0].clientY-startTouch.clientY
 if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))move(index-Math.sign(dx))
 startTouch=null
},{passive:true})
