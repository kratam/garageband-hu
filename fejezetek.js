const chapterList=el('chapters'),scriptList=el('lines')
let chapterButtons=[],lineButtons=[],lastChapter,lastLine
function jump(time){
 player.currentTime=time
 player.play().catch(()=>{})
 player.scrollIntoView({block:'center'})
}
function timedButton([time,title]){
 const b=document.createElement('button')
 const stamp=document.createElement('span')
 stamp.textContent=Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0')
 b.append(stamp,document.createTextNode(title))
 b.onclick=()=>jump(time)
 return b
}
function highlight(buttons,old,index){
 if(old!==index){
  buttons[old]?.removeAttribute('aria-current')
  buttons[index]?.setAttribute('aria-current','true')
 }
 return index
}
let lines=[]
function syncTime(){
 const t=player.currentTime
 lastChapter=highlight(chapterButtons,lastChapter,current.chapters.findLastIndex(([time])=>time<=t))
 lastLine=highlight(lineButtons,lastLine,lines.findLastIndex(([time])=>time<=t))
}
function showChapters(){
 lastLine=lastChapter=undefined
 chapterButtons=current.chapters.map(timedButton)
 chapterList.replaceChildren(...chapterButtons)
 lines=current.subs.trim().split(/\n\s*\n/).slice(1).map(block=>{
  const [,stamp,...text]=block.split('\n')
  const [h,m,s]=stamp.split(' ')[0].split(':').map(Number)
  return [3600*h+60*m+s,text.join(' ')]
 })
 lineButtons=lines.map(timedButton)
 scriptList.replaceChildren(...lineButtons)
 el('transcript').open=false
 el('search').value=''
 scriptList.scrollTop=0
 syncTime()
}
function normalizeText(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
el('search').oninput=e=>{
 const q=normalizeText(e.target.value.trim())
 lineButtons.forEach((b,i)=>b.hidden=!normalizeText(lines[i][1]).includes(q))
 el('empty').hidden=lineButtons.some(b=>!b.hidden)
 scriptList.scrollTop=0
}
player.addEventListener('timeupdate',syncTime)
