// Світло: кнопка «Увімкнути сповіщення в Telegram». Окремий файл, app.js не змінює.
(function(){
var API='https://svitlo-bot.popkornrolovic.workers.dev/api';
var NAMES={cherkasy:'Черкаська обл.',chernihiv:'Чернігівська обл.',dnipro:'м. Дніпро (ДТЕК)',ivfrank:'Івано-Франківська обл.',kharkiv:'Харківська обл.',khmelnytskyi:'Хмельницька обл.',kyiv:'м. Київ (ДТЕК)',kyivobl:'Київська обл. (ДТЕК)',lviv:'Львівська обл.',odesa:'м. Одеса (ДТЕК)',poltava:'Полтавська обл.',rivne:'Рівненська обл.',ternopil:'Тернопільська обл.',zakarpattia:'Закарпатська обл.',zaporizhzhia:'Запорізька обл.',zhytomyr:'Житомирська обл.'};
var T={
 title:'Сповіщення в Telegram',
 off:'Сповіщення вимкнено. Оберіть область, чергу та час вище, потім натисніть кнопку.',
 on:'Сповіщення увімкнено',
 enable:'Увімкнути сповіщення',
 update:'Оновити за поточним вибором',
 disable:'Вимкнути',
 saved:'Готово! Бот надішле повідомлення в Telegram.',
 stopped:'Сповіщення вимкнено.',
 noWarn:'Оберіть час попередження: 15, 30 або 60 хв.',
 noSel:'Не вдалося визначити область або чергу. Оберіть їх на вкладці «Область».',
 startBot:'Спочатку відкрийте бота в Telegram і натисніть Start, потім повторіть.',
 fail:'Не вдалося зберегти. Спробуйте пізніше.'
};
var tg,initData,card,status,msg,b1,b2,sub=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function call(b){b.initData=initData;return fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json();});}
function css(){
 var s=document.createElement('style');
 s.textContent='.nt-card{margin-top:22px;padding:16px;border-radius:18px;background:var(--card);border:1px solid var(--ln);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}'+
 '.nt-card h3{font-family:Unbounded,sans-serif;font-weight:500;font-size:15px;margin:0 0 8px}'+
 '.nt-st{font-size:13px;line-height:1.55;color:var(--mu);margin:0 0 12px}'+
 '.nt-b{width:100%;height:48px;border-radius:14px;border:1px solid var(--am);background:var(--am);color:var(--onam);font-size:15px;font-weight:700;margin-top:8px}'+
 '.nt-b.alt{background:none;color:var(--amtx)}'+
 '.nt-b:disabled{opacity:.5}'+
 '.nt-msg{font-size:12px;color:var(--amtx);margin:10px 0 0;min-height:16px}';
 document.head.appendChild(s);
}
function selection(){
 var sel=document.getElementById('reg'),id=null,i;
 if(sel){
  var v=sel.value,o=sel.options[sel.selectedIndex],txt=o&&o.text;
  if(NAMES[v])id=v;
  else for(i in NAMES)if(NAMES[i]===txt)id=i;
 }
 if(!id){var rn=document.getElementById('rn');if(rn)for(i in NAMES)if(NAMES[i]===rn.textContent.trim())id=i;}
 var qn=document.getElementById('qn'),q=qn?qn.textContent.trim():'';
 var on=document.querySelector('#warn .on'),w=on?parseInt(on.textContent,10):0;
 return {r:id,q:q,w:w};
}
function render(){
 status.textContent=sub?(T.on+': '+(NAMES[sub.r]||sub.r)+', черга '+sub.q+', за '+sub.w+' хв до відключення.'):T.off;
 b1.textContent=sub?T.update:T.enable;
 b2.style.display=sub?'':'none';
}
function busy(f){b1.disabled=f;b2.disabled=f;}
function save(){
 var s=selection();msg.textContent='';
 if([15,30,60].indexOf(s.w)<0){msg.textContent=T.noWarn;return;}
 if(!s.r||!s.q){msg.textContent=T.noSel;return;}
 busy(true);
 call({action:'set',r:s.r,q:s.q,w:s.w}).then(function(r){
  busy(false);
  if(r.ok){sub=r.sub;msg.textContent=T.saved;render();}
  else if(r.error==='start_bot')msg.textContent=T.startBot;
  else msg.textContent=T.fail;
 }).catch(function(){busy(false);msg.textContent=T.fail;});
}
function stop(){
 busy(true);msg.textContent='';
 call({action:'stop'}).then(function(r){busy(false);if(r.ok){sub=null;msg.textContent=T.stopped;render();}else msg.textContent=T.fail;})
 .catch(function(){busy(false);msg.textContent=T.fail;});
}
function init(){
 tg=window.Telegram&&window.Telegram.WebApp;
 initData=tg&&tg.initData;
 var view=document.getElementById('v-s');
 if(!initData||!view)return;
 css();
 card=el('div','nt-card');card.appendChild(el('h3',null,T.title));
 status=el('p','nt-st');card.appendChild(status);
 b1=el('button','nt-b');b1.type='button';b1.onclick=save;card.appendChild(b1);
 b2=el('button','nt-b alt',T.disable);b2.type='button';b2.onclick=stop;card.appendChild(b2);
 msg=el('p','nt-msg');msg.setAttribute('aria-live','polite');card.appendChild(msg);
 var sp=document.getElementById('sp-card');
 if(sp)view.insertBefore(card,sp);else view.appendChild(card);
 render();
 call({action:'get'}).then(function(r){if(r.ok){sub=r.sub;render();}}).catch(function(){});
}
if(window.Telegram&&window.Telegram.WebApp)init();
else{var s=document.createElement('script');s.src='https://telegram.org/js/telegram-web-app.js';s.onload=init;document.head.appendChild(s);}
})();
                                                          
