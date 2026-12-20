if(document.documentElement.hasAttribute('data-hub')){
 const homeLink=document.createElement('a')
 homeLink.href='/'
 homeLink.textContent='برگشت به خانه'
 homeLink.style.cssText='color:inherit;text-decoration:none;font-size:12px;padding:8px;white-space:nowrap'
 const attach=()=>{const el=document.querySelector('.brand');if(el&&!el.contains(homeLink))el.append(homeLink)}
 new MutationObserver(attach).observe(document.getElementById('head'),{childList:true})
}
const $=id=>document.getElementById(id), I=k=>icons[k], fa=s=>String(s).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const J=jalaali, key=d=>{let {jy,jm,jd}=J.toJalaali(d);return jy*10000+jm*100+jd}
let today=key(new Date());const year=k=>Math.floor(k/10000),month=k=>Math.floor(k/100)%100
const months='فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند'.split(' '),cats=['کاری','شخصی','سلامتی','یادگیری'],themes=['آفتاب','جنگل','شب']
function date(k){let {gy,gm,gd}=J.toGregorian(year(k),month(k),k%100);return new Date(gy,gm-1,gd,12)}
function shift(k,n){let d=date(k);d.setDate(d.getDate()+n);return key(d)}
function fmt(k){return fa(k%100+' '+months[month(k)-1]+' '+year(k))}
const B=(fn,label='',icon='',cls='',hint=label)=>`<button type="button" class="${cls}" onclick="${fn}" aria-label="${hint}" title="${hint}">${icon?I(icon):''}${label}</button>`
const modal=$('modal'),row=(a,b='')=>`<div class="row">${a}${b}</div>`,flex=(...args)=>`<div class="flex">${args.join('')}</div>`
function pop(title,content){modal.className='';modal.removeAttribute('style');modal.innerHTML=row(`<h2>${title}</h2>`,B('modal.close()','','x','','بستن'))+content;if(!modal.open)modal.showModal()}
function download(name,text){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}

const names=['خانه','تراکنش‌ها','بودجه','حساب‌ها','سررسیدها','پس‌انداز','گزارش‌ها'],symbols=['layout-dashboard','receipt-text','chart-pie','wallet','calendar-days','piggy-bank','chart-no-axes-column']
const types=['هزینه','درآمد','انتقال'],base=['خوراک','مسکن','رفت‌وآمد','خرید','سلامت','تفریح','سایر'],glyph=['utensils','house','car','shopping-bag','heart-pulse','clapperboard','receipt-text'],palette=['#ff9779','#ae98ff','#74c1ff','#fac666','#70e7c7','#fa90bb','#a6b0c9']
const period=k=>Math.floor(k/100),current=()=>period(key(new Date())),seq=n=>Array.from({length:n},(_,i)=>i),sum=(a,f=x=>x.v)=>a.reduce((s,t)=>s+f(t),0)
let m=current(),page=0,kind=-1,account=-1,category=-1,hidden=false,all=false,term=''
const monthName=()=>months[m%100-1]+' '+fa(Math.floor(m/100)),num=x=>hidden?'••••':x.toLocaleString('fa-IR'),cash=x=>`<bdi>${num(x)}</bdi> <small class="unit">تومان</small>`,empty=s=>`<p class="empty">${s}</p>`
function fresh(){return {accounts:[],tx:[],budgets:[],goals:[],bills:[]}}
function loadPersonal(){
 try{
   const stored=localStorage.getItem('money2')
   if(stored)return JSON.parse(stored)
   return JSON.parse(localStorage.getItem('money1'))?.data?.[0] ?? fresh()
 }catch{return fresh()}
}
let d=loadPersonal()
const monthly=()=>d.tx.filter(t=>period(t.k)===m),total=(a,type)=>sum(a.filter(t=>t.type===type)),balance=i=>d.accounts[i].v+sum(d.tx,t=>t.a===i?(t.type===1?t.v:-t.v):t.type===2&&t.to===i?t.v:0)
const categories=()=>[...new Set([...base,...d.budgets.map(b=>b.name),...d.tx.filter(t=>!t.type).map(t=>t.cat)])]
function localSave(){try{localStorage.money2=JSON.stringify(d)}catch{$('toast').hidden=false;$('toast').textContent='مرورگر اجازه ذخیره‌سازی نمی‌دهد. خروجی بگیر.'}}
function go(n){page=n;kind=account=category=-1;term='';all=false;modal.close();render();scrollTo(0,0)}
function move(n){let a=m*100+1;m=n?period(shift(a,n<0?-1:31)):current();render()}
const controls=()=>flex(B('move(-1)','','chevron-right','','ماه قبل'),B('move(0)',monthName(),'','period','ماه جاری'),B('move(1)','','chevron-left','','ماه بعد'))
function render(){
document.body.dataset.page=page
$('side').innerHTML=names.map((x,i)=>B('go('+i+')',`<span>${x}</span>`,symbols[i],page===i?'current':'',x)).join('')
$('head').innerHTML=row(flex(B('menu()','','grip','glass','فهرست'),'<div class="brand">'+I('wallet')+'Money</div>'),flex(B('hidden=!hidden;render()','',hidden?'eye-off':'eye','glass','پنهان کردن مبالغ'),B('backup()','','settings-2','glass','داده‌ها')))
$('view').innerHTML=(page?row('<h1>'+names[page]+'</h1>',[1,2,6].includes(page)?controls():''):'')+[home,ledger,budgets,accounts,bills,goals,reports][page]()
}
function menu(){pop('Money',`<div class="launcher">${names.map((n,i)=>B('go('+i+')',n,symbols[i])).join('')}${B('transaction()','ثبت هزینه','plus')}${B('backup()','داده‌ها','download')}</div>`)}
function home(){
let a=monthly(),inc=total(a,1),out=total(a,0)
return `<div class="hero"><small>موجودی کل حساب‌ها</small><div>${cash(sum(seq(d.accounts.length),balance))}</div>${d.accounts.length===0?B('record(3)','افزودن اولین حساب','plus','primary'):flex(B('transaction()','ثبت تراکنش','plus','primary'),B('transaction(-1,2)','انتقال','arrow-right-left','glass'))}</div>
${row(controls(),B('go(6)','گزارش‌ها','arrow-up-left','link'))}<div class="summary">${['درآمد ماه','هزینه ماه','خالص ماه'].map((n,i)=>`<button onclick="${i===2?'go(6)':'filtered('+(1-i)+')'}"><span>${I(['arrow-down-left','arrow-up-right','wallet'][i])}${n}</span><strong>${cash([inc,out,inc-out][i])}</strong></button>`).join('')}</div>
<div class="split"><section>${row('<h2>تراکنش‌های اخیر ماه</h2>',B('go(1)','همه تراکنش‌ها','arrow-left','link'))}${lines(a.slice().sort((x,y)=>y.k-x.k).slice(0,5))}</section><section class="insights">${row('<h2>بودجه ماه</h2>',B('go(2)','','arrow-up-left','glass','بودجه'))}${limits().slice(0,3).map(bar).join('')||B('record(2)','تعیین بودجه','plus')}<hr>${row('<h2>نزدیک‌ترین سررسید</h2>',B('go(4)','','arrow-up-left','','سررسیدها'))}${due().slice(0,1).map(billLine).join('')||'<p>پرداختی در انتظار نیست</p>'}</section></div>`
}
function filtered(i){go(1);kind=i;render()}
function icon(cat,type=0){let i=base.indexOf(cat);return `<i class="symbol" style="--c:${type===1?'#6de5bb':type===2?'#8ebaff':palette[i]||'#b7a3ff'}">${I(type===1?'banknote':type===2?'arrow-right-left':glyph[i]||'receipt-text')}</i>`}
function lines(items){return items.map(t=>`<button class="line" onclick="transaction(${d.tx.indexOf(t)})">${icon(t.cat,t.type)}<span>${esc(t.name)}<small>${esc(d.accounts[t.a].name)} · ${esc(t.type===2?'به '+d.accounts[t.to].name:t.cat)} · ${fmt(t.k)}</small></span><strong class="type${t.type}">${cash(t.type===0?-t.v:t.v)}</strong></button>`).join('')||empty('تراکنشی برای این بازه ثبت نشده')}
function options(list,value){return list.map((x,i)=>`<option value="${i}" ${value===i?'selected':''}>${esc(x)}</option>`).join('')}
function select(list,v,action){return `<select onchange="${action}=+this.value-1;render()">${options(list,v+1)}</select>`}
function results(){return (all?d.tx:monthly()).filter(t=>(kind<0||kind===t.type)&&(account<0||t.a===account||t.to===account)&&(category<0||t.cat===categories()[category])&&[t.name,t.cat,t.note].join(' ').toLowerCase().includes(term.toLowerCase())).sort((a,b)=>b.k-a.k)}
function ledger(){return `<div class="tools">${B('transaction()','ثبت تراکنش','plus','primary')}${select(['همه انواع',...types],kind,'kind')}${select(['همه حساب‌ها',...d.accounts.map(a=>a.name)],account,'account')}${select(['همه دسته‌های هزینه',...categories()],category,'category')}${B('all=!all;render()',all?'همه تاریخ‌ها':'فقط ماه انتخابی','calendar-days','outline')}${B('csv()','CSV','download','outline')}</div><input placeholder="جستجو در تراکنش‌ها" value="${esc(term)}" oninput="term=this.value;$('lines').innerHTML=lines(results())"><section id="lines">${lines(results())}</section>`}
const limits=()=>d.budgets.filter(b=>b.m===m),spent=b=>sum(monthly().filter(t=>t.type===0&&t.cat===b.name))
function bar(b){
let goal='saved'in b,x=goal?b.saved:spent(b),pct=Math.round(x/b.v*100)
return `<button class="limit" onclick="record(${goal?5:2},${(goal?d.goals:d.budgets).indexOf(b)})">${row(esc(b.name),'<b>'+num(pct)+'٪</b>')}<div class="progress"><i style="width:${Math.min(100,pct)}%;background:${goal?'#6de5bb':x>b.v?'#ff5368':palette[base.indexOf(b.name)]||'#bc9dfa'}"></i></div><small>${num(x)} از ${cash(b.v)} ${!goal&&x>b.v?' · بیش از سقف':''}</small></button>`}
function budgets(){return row('<p>سقف هزینه به تفکیک دسته</p>',B('record(2)','بودجه جدید','plus','primary'))+limits().map(bar).join('')+(!limits().length?empty('برای این ماه بودجه‌ای تعیین نشده'):'')}
function accounts(){return row('<p>موجودی کل · '+cash(sum(seq(d.accounts.length),balance))+'</p>',B('record(3)','حساب جدید','plus','primary'))+d.accounts.map((a,i)=>`<div class="line">${I('landmark')}<span>${esc(a.name)}<small>${cash(balance(i))}</small></span>${B('go(1);account='+i+';all=true;render()','گردش حساب','receipt-text')}${B('record(3,'+i+')','','pencil','','ویرایش')}</div>`).join('')+B('transaction(-1,2)','انتقال بین حساب‌ها','arrow-right-left','outline')}
const due=()=>d.bills.filter(b=>!d.tx.some(t=>t.bill===b.id&&b.id)).sort((a,b)=>a.k-b.k)
function billLine(b){let i=d.bills.indexOf(b);return `<div class="line"><span>${esc(b.name)}<small>${fmt(b.k)} ${b.k<key(new Date())?' · معوق':''} · ${cash(b.v)}</small></span>${B('pay('+i+')','ثبت پرداخت','','outline')}${B('record(4,'+i+')','','pencil','','ویرایش')}</div>`}
function bills(){return row('<p>قبض‌ها و اقساط</p>',B('record(4)','سررسید جدید','plus','primary'))+(due().map(billLine).join('')||empty('پرداختی در انتظار نیست'))+'<h2>پرداخت‌شده</h2>'+lines(d.tx.filter(t=>t.bill))}
function goals(){return row('<p>مبلغ پس‌انداز را دستی به‌روزرسانی کن. موجودی حساب تغییر نمی‌کند.</p>',B('record(5)','هدف جدید','plus','primary'))+d.goals.map(bar).join('')}
function reports(){
let yearTx=d.tx.filter(t=>year(t.k)===Math.floor(m/100)),pairs=seq(12).map(i=>[1,0].map(type=>total(yearTx.filter(t=>month(t.k)===i+1),type))),max=Math.max(1,...pairs.flat())
return `<section class="card">${row('<h2>گردش سال '+fa(Math.floor(m/100))+'</h2>',B('csv(true)','خروجی سال','download','outline'))}<p class="type1">درآمد · ${cash(total(yearTx,1))}</p><p class="type0">هزینه · ${cash(total(yearTx,0))}</p><div class="annual bars">${pairs.map((a,i)=>`<button onclick="m=${Math.floor(m/100)*100+i+1};render()" class="${m%100===i+1?'active':''}"><div>${a.map((v,j)=>`<i style="height:${100*v/max}%;background:${j?'#ff7388':'#6de5bb'}"></i>`).join('')}</div><small>${months[i]}</small></button>`).join('')}</div></section><h2>هزینه‌های ${monthName()} · ${cash(total(monthly(),0))}</h2>`+categories().map(name=>({name,v:spent({name})})).filter(x=>x.v).sort((a,b)=>b.v-a.v).map(x=>row(flex(icon(x.name),esc(x.name)),'<b>'+cash(x.v)+'</b>')).join('')
}


const label=(s,html)=>`<label>${s}${html}</label>`,input=(s,n,v='',extra='')=>label(s,`<input name="${n}" value="${esc(String(v))}" ${extra}>`),amount=(s='مبلغ به تومان',n='v',v='')=>input(s,n,v,'required inputmode="numeric"'),dateField=k=>input('تاریخ شمسی','k',[year(k),month(k),k%100].join('/'),'required dir="ltr"')
function digits(s){return String(s).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c))}
function money(s,minimum=1){let v=digits(s).replace(/[,٬]/g,'').trim();if(!/^-?\d+$/.test(v)||!Number.isSafeInteger(+v)||+v<minimum)throw Error('مبلغ صحیح به تومان وارد کن');return +v}
function parseDay(s){let [y,m,d]=digits(s).trim().split('/').map(Number);if(!/^\d{4}\/\d{1,2}\/\d{1,2}$/.test(digits(s).trim())||y<1200||y>1600||!J.isValidJalaaliDate(y,m,d))throw Error('تاریخ شمسی معتبر وارد کن');return y*10000+m*100+d}
function closeForm(){save();modal.close();render()}
function form(title,body,submit,remove){
pop(title,`<form id="form">${body}<p class="danger" id="err"></p>${row('<button class="primary">ذخیره</button>',remove?B('','حذف','trash-2','danger'):'')}</form>`)
$('form').onsubmit=e=>{e.preventDefault();try{let x=Object.fromEntries(new FormData(e.target));x.name=x.name.trim();if(!x.name)throw Error('عنوان را وارد کن');submit(x);closeForm()}catch(e){$('err').textContent=e.message}}
if(remove)modal.querySelector('button.danger').onclick=()=>{if(confirm('این مورد حذف شود؟'))try{remove();closeForm()}catch(e){$('err').textContent=e.message}}
}
function catField(v){return input('دسته‌بندی','cat',v,'list="cats" maxlength="40"')+'<datalist id="cats">'+[...new Set([...categories(),'حقوق','پروژه'])].map(c=>`<option value="${esc(c)}"></option>`).join('')+'</datalist>'}
function pay(i){let b=d.bills[i];transaction(-1,0,b)}
function transaction(i=-1,type=0,bill=null){
if(d.accounts.length<(type===2?2:1)){
 const hint=d.accounts.length?'برای انتقال، حساب دوم را اضافه کن.':'برای شروع، اولین حساب خودت را بساز.'
 pop('افزودن حساب','<p>'+hint+'</p>'+B('record(3)','حساب جدید','plus','primary'));return
}
let k=key(new Date()),t=d.tx[i]||{name:bill?.name||'',cat:bill?.cat||'',type,a:0,to:1,v:bill?.v||'',k:bill||m===period(k)?k:Math.min(m,current())*100+1,note:''}
let ac=d.accounts.map(a=>a.name)
form(i<0?'ثبت تراکنش':'ویرایش تراکنش',label('نوع تراکنش',`<select name="type" onchange="syncType()">${options(bill||t.bill?['هزینه']:types,t.type)}</select>`)+input('عنوان','name',t.name,'required maxlength="100"')+flex(amount(undefined,'v',t.v),dateField(t.k))+label('حساب',`<select name="a">${options(ac,t.a)}</select>`)+`<div id="dest">${label('حساب مقصد',`<select name="to">${options(ac,t.to)}</select>`)}</div><div id="group">${catField(t.cat)}</div>`+input('یادداشت','note',t.note),x=>{
let k=parseDay(x.k);if(k>key(new Date()))throw Error('برای تاریخ آینده از سررسیدها استفاده کن')
let type=+x.type;if(type===2&&x.a===x.to)throw Error('دو حساب متفاوت انتخاب کن')
let item={name:x.name,type,k,v:money(x.v),a:+x.a,to:type===2?+x.to:-1,cat:type===2?'انتقال':x.cat.trim()||(type?'درآمد':'سایر'),note:x.note}
if(bill){bill.id??=Date.now();item.bill=bill.id}else if(t.bill)item.bill=t.bill
if(i<0)d.tx.unshift(item);else d.tx[i]=item
m=period(k);if(page===1){kind=category=account=-1;term=''}
},i<0?null:()=>d.tx.splice(i,1))
syncType()
}
function syncType(){let tr=$('form').elements.type.value==='2';$('dest').hidden=!tr;$('group').hidden=tr}
function record(n,i=-1){
let list=[,,d.budgets,d.accounts,d.bills,d.goals][n],a=list[i]||{},title=['','','بودجه '+monthName(),'حساب','سررسید','هدف پس‌انداز'][n]
form(title,input(n===2?'دسته هزینه':'عنوان','name',a.name||'','required maxlength="55" '+(n===2?'list="categories"':''))+(n===2?'<datalist id="categories">'+categories().map(x=>`<option value="${esc(x)}"></option>`).join('')+'</datalist>':'')+amount(n===3?'موجودی اولیه به تومان':n===2?'سقف ماهانه به تومان':n===5?'مبلغ هدف به تومان':undefined,'v',a.v??(n===3?0:''))+(n===4?dateField(a.k||key(new Date()))+catField(a.cat||''):n===5?amount('پس‌انداز فعلی به تومان','saved',a.saved??0):''),x=>{
let b={name:x.name,v:money(x.v,n===3?-Number.MAX_SAFE_INTEGER:1)}
if(n===2)b.m=m
if([2,3].includes(n)&&list.some((y,j)=>j!==i&&y.name===b.name&&y.m===b.m))throw Error('قبلاً ثبت شده')
if(n===4){b.k=parseDay(x.k);b.cat=x.cat.trim()||'سایر'}
if(n===5)b.saved=money(x.saved,0)
if(i<0)list.push(b);else list[i]=b
},i<0?null:()=>{
if(n===3){if(d.tx.some(t=>t.a===i||t.to===i))throw Error('حذف حساب دارای تراکنش ممکن نیست')
d.tx.forEach(t=>{if(t.a>i)t.a--;if(t.to>i)t.to--});account=-1}
list.splice(i,1)})
}
function csv(annual=false){
let data=annual?d.tx.filter(t=>year(t.k)===Math.floor(m/100)):results()
let rows=[['تاریخ','عنوان','نوع','تومان','دسته','حساب','مقصد','یادداشت'],...data.map(t=>[fmt(t.k),t.name,types[t.type],t.v,t.cat,d.accounts[t.a].name,d.accounts[t.to]?.name||'',t.note])]
download('Money.csv','\ufeff'+rows.map(a=>a.map(x=>'"'+String(x).replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'))
}
function backup(){pop('اطلاعات شخصی',accountTools()+'<p>فایل خروجی شامل مبالغ و یادداشت‌هاست و رمزگذاری نشده.</p>'+B("download('Money.json',JSON.stringify(d))",'خروجی کامل JSON','download','outline'))}
modal.addEventListener('click',e=>{let r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()})
const hosted=document.documentElement.hasAttribute('data-server')
const authHeaders={'X-App':'Money','Content-Type':'application/json'}
let version=0,unsent=null,busy=false,failed=false,ready=false
function save(){
 if(!ready)return
 if(!hosted){localSave();return}
 unsent=JSON.stringify(d)
 if(!busy&&!failed)flush()
}
function syncAlert(text,conflict){
 const warning=$('syncWarning')
 warning.hidden=false
 warning.innerHTML=text+B('exportUnsaved()','خروجی JSON')+(conflict?B('location.reload()','بارگذاری دوباره'):B('retrySync()','تلاش دوباره'))
}
function exportUnsaved(){download('Money-unsaved.json',JSON.stringify(d))}
function retrySync(){failed=false;flush()}
async function flush(){
 if(busy)return
 busy=true
 try{
  while(unsent!==null){
   const snapshot=unsent
   const response=await fetch('./api/state',{method:'PUT',headers:authHeaders,body:'{"version":'+version+',"data":'+snapshot+'}'})
   if(!response.ok){
    failed=true
    syncAlert(response.status===409?'نسخه جدیدتری روی سرور هست. قبل از بازخوانی، تغییرات خودت را دانلود کن.':response.status===401?'نشست تمام شده. تغییرات را دانلود کن و دوباره وارد شو.':'ذخیره انجام نشد.',[401,409].includes(response.status))
    break
   }
   version=(await response.json()).version
   if(snapshot===unsent)unsent=null
   $('syncWarning').hidden=true
  }
 }catch{failed=true;syncAlert('ارتباط با سرور قطع شد.',false)}
 finally{busy=false}
}
function accountTools(){
 return hosted?'<p>داده‌ها روی سرور شخصی ذخیره می‌شوند.</p>'+B('logout()','خروج از حساب','arrow-left','outline'):'<p>داده‌ها فقط در این مرورگر ذخیره می‌شوند.</p>'
}
async function logout(){
 if(unsent!==null){alert('ابتدا تغییرات را ذخیره کن');return}
 const res=await fetch('./api/logout',{method:'POST',headers:authHeaders})
 if(res.ok)location.replace('/')
}
async function boot(){
 if(hosted){
  try{
   const r=await fetch('./api/state')
   if(r.status===401){location.reload();return}
   if(!r.ok)throw Error()
   let s=await r.json()
   version=s.version
   if(s.data)d=s.data
   else if(JSON.stringify(d)!==JSON.stringify(fresh())&&confirm('اطلاعات قبلی همین مرورگر به سرور شخصی منتقل شود؟')){
    unsent=JSON.stringify(d);await flush()
   }else d=fresh()
  }catch{$('view').textContent='خواندن اطلاعات سرور ممکن نشد. صفحه را دوباره بارگذاری کن.';return}
 }
 ready=true
 render();
}
document.body.insertAdjacentHTML('beforeend','<section hidden id="syncWarning" style="position:fixed;top:8px;left:5%;right:5%;background:#602333;padding:12px;border-radius:12px;z-index:99"></section>')
window.addEventListener('beforeunload',event=>{if(unsent!==null){event.preventDefault();event.returnValue=''}})
window.addEventListener('pageshow',e=>{if(hosted&&!document.documentElement.hasAttribute('data-hub')&&e.persisted&&unsent===null)location.reload()})
boot()

if(document.documentElement.hasAttribute('data-hub')){
 window.hubBusy=()=>!ready||busy||unsent!==null||modal.open
 window.hubSync=async revision=>{
   const canSync=()=>!window.hubBusy()&&!document.activeElement?.matches('textarea,input,select')
   if(!canSync()||revision<=version)return
   const response=await fetch('./api/state',{cache:'no-store'})
   if(!response.ok)return
   const next=await response.json()
   if(!canSync()||next.version<=version||!next.data)return
   d=next.data
   version=next.version
   render()
 }
}
