/* Study Tracker Pro 4.0 - Focus & Insights */
(function(){
 const $=id=>document.getElementById(id);
 const key='stp4_sessions', goalKey='stp4_goal';
 let seconds=25*60, running=false, interval=null, mode='focus';
 function records(){try{return JSON.parse(localStorage.getItem(key)||'[]')}catch(e){return[]}}
 function today(){return new Date().toISOString().slice(0,10)}
 function renderStats(){
  const data=records(),d=today(),todayRows=data.filter(x=>x.date===d),mins=todayRows.reduce((s,x)=>s+x.minutes,0);
  const goal=Number(localStorage.getItem(goalKey)||120),weekStart=new Date();weekStart.setHours(0,0,0,0);weekStart.setDate(weekStart.getDate()-6);
  const week=data.filter(x=>new Date(x.date+'T00:00:00')>=weekStart).reduce((s,x)=>s+x.minutes,0);
  $('v4TodayMinutes').textContent=mins+' মিনিট';$('v4WeekMinutes').textContent=week+' মিনিট';$('v4Sessions').textContent=todayRows.length+' সেশন';
  $('v4GoalLabel').textContent=mins+' / '+goal+' মিনিট';$('v4GoalFill').style.width=Math.min(100,mins/goal*100)+'%';
  $('v4GoalInput').value=goal;
  const days=Array.from({length:7},(_,i)=>{const dt=new Date();dt.setDate(dt.getDate()-(6-i));const date=dt.toISOString().slice(0,10);return{date,label:['রবি','সোম','মঙ্গল','বুধ','বৃহঃ','শুক্র','শনি'][dt.getDay()],minutes:data.filter(x=>x.date===date).reduce((s,x)=>s+x.minutes,0)}});
  $('v4WeekBars').innerHTML=days.map(x=>'<div class="v4-day"><div class="v4-bar-wrap"><div class="v4-bar" style="height:'+Math.min(100,Math.max(4,x.minutes/180*100))+'%"></div></div><b>'+x.minutes+'</b><small>'+x.label+'</small></div>').join('');
 }
 function paintTimer(){const m=String(Math.floor(seconds/60)).padStart(2,'0'),s=String(seconds%60).padStart(2,'0');$('v4Timer').textContent=m+':'+s;$('v4TimerMode').textContent=mode==='focus'?'FOCUS SESSION':'SHORT BREAK'}
 function stop(){running=false;clearInterval(interval);interval=null;$('v4Start').textContent='▶ শুরু';}
 function tick(){if(seconds>0){seconds--;paintTimer();return}stop();if(mode==='focus'){const data=records();data.push({date:today(),minutes:25});localStorage.setItem(key,JSON.stringify(data));renderStats();alert('দারুণ! ২৫ মিনিটের Focus Session সম্পন্ন হয়েছে। এবার একটু বিরতি নাও।');mode='break';seconds=5*60}else{alert('বিরতি শেষ। আবার মনোযোগ দিয়ে শুরু করো!');mode='focus';seconds=25*60}paintTimer()}
 function init(){
  if(!$('v4Timer'))return;
  paintTimer();renderStats();
  $('v4Start').onclick=()=>{if(running){stop();return}running=true;$('v4Start').textContent='⏸ বিরতি';interval=setInterval(tick,1000)};
  $('v4Reset').onclick=()=>{stop();seconds=mode==='focus'?25*60:5*60;paintTimer()};
  $('v4Skip').onclick=()=>{stop();mode=mode==='focus'?'break':'focus';seconds=mode==='focus'?25*60:5*60;paintTimer()};
  $('v4SaveGoal').onclick=()=>{const n=Math.max(15,Math.min(720,Number($('v4GoalInput').value)||120));localStorage.setItem(goalKey,n);renderStats();$('v4GoalSaved').textContent='আজকের লক্ষ্য সংরক্ষিত হয়েছে ✓'};
  $('v4LogRefresh').onclick=renderStats;
 }
 window.addEventListener('load',()=>setTimeout(init,250));
})();
