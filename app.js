const $=s=>document.querySelector(s),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='sh-study-v1',fresh=()=>({v:1,logs:{},errors:{},cards:{},done:{},draft:{},last:{},day:0,mode:30,subject:'C',theme:'auto'})
let S=fresh()
try{S=JSON.parse(localStorage.getItem(key))||S}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{notice('此浏览器无法保存。请导出记录。')}}
function notice(t){$('#toast').textContent=t;clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('#toast').textContent='',3500)}
function btn(label,action,cl=''){return '<button class="'+cl+'" onclick="'+esc(action)+'">'+label+'</button>'}
const nav=(label,path,cl)=>btn(label,"go('"+path+"')",cl)
function go(path){if(location.hash.slice(1)==path)render();else location.hash=path}
function guide(l){return '<h2>'+l.ask+'</h2><p>'+l.base+'</p><div class="note">'+l.rule+'</div><h3>跟做一道</h3><p>'+l.example+'</p><p class="muted">留意 · '+l.pit+'</p>'}
function frame(t,b){$('main').innerHTML='<h1>'+t+'</h1>'+b}
function render(){let [p,i]=location.hash.slice(1).split('/');$('header').innerHTML=nav('理化研习室','');if(p=='learn'){let l=L[i];frame(l.title,guide(l)+nav('开始练习','q/'+l.qs[0]))}else if(p=='q'){let q=Q[i];frame(q.l.title,'<p>'+q.prompt+'</p>'+q.opts.join(' / ')+'<textarea></textarea><details><summary>核对</summary>'+q.key+' '+q.why+'</details>'+nav('下一题','q/'+(q.l.qs[q.l.qs.indexOf(i)+1]||i)))}else frame('今日冲刺',Object.values(L).map(l=>nav(l.title,'learn/'+l.id)).join(''))}
window.onhashchange=render;render()
