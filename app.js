const $=s=>document.querySelector(s),panel=$('#toolPanel'),workspace=$('#workspace');let lang='en';
const names={qr:'QR Code Maker',age:'Age Calculator',percent:'Percentage Calculator',emi:'EMI Calculator',caption:'Bio & Caption Ideas',resume:'Resume Draft',image:'Image Info',text:'Text Formatter',words:'Word Counter',password:'Password Generator',gst:'GST Calculator',discount:'Discount Calculator',unit:'Unit Converter',json:'JSON Formatter',url:'URL Encoder',color:'Color Picker',dateDiff:'Date Difference',bmi:'BMI Calculator',tip:'Tip Calculator',random:'Random Picker',slug:'URL Slug Maker',case:'Remove Extra Spaces'};
function f(label,ph,type='text',id='v'){return '<label class="field">'+label+'<input id="'+id+'" type="'+type+'" placeholder="'+ph+'"></label>'}
function openTool(k){
 let body='';
 if(k==='qr')body=f('Text or URL','https://example.com')+'<button class="primary" id="go">Generate QR</button><div class="result" id="out"></div>';
 if(k==='age')body=f('Date of birth','','date')+'<button class="primary" id="go">Calculate age</button><div class="result" id="out"></div>';
 if(k==='percent')body=f('Value','25','number')+f('Total','200','number','v2')+'<button class="primary" id="go">Calculate</button><div class="result" id="out"></div>';
 if(k==='emi')body=f('Loan amount (₹)','500000','number')+f('Annual interest rate (%)','10','number','v2')+f('Duration (months)','60','number','v3')+'<button class="primary" id="go">Calculate EMI</button><div class="result" id="out"></div>';
 if(k==='caption')body='<label class="field">Style<select id="v"><option>Attitude</option><option>Professional</option><option>Funny</option><option>Creator</option></select></label><button class="primary" id="go">Generate ideas</button><div class="result" id="out"></div>';
 if(k==='resume')body=f('Full name','Your name')+f('Role','e.g. Designer','text','v2')+'<label class="field">Skills<textarea id="v3"></textarea></label>'+f('Contact','Email or phone','text','v4')+'<button class="primary" id="go">Create draft</button><div class="result" id="out"></div>';
 if(k==='image')body='<label class="field">Choose image<input id="v" type="file" accept="image/*"></label><div class="result" id="out">Image details appear here.</div>';
 if(k==='text'||k==='case')body='<label class="field">Text<textarea id="v"></textarea></label><button class="primary" data-case="upper">UPPERCASE</button> <button class="primary" data-case="lower">lowercase</button> <button class="primary" data-case="title">Title Case</button><div class="result" id="out"></div>';
 if(k==='words')body='<label class="field">Paste text<textarea id="v"></textarea></label><button class="primary" id="go">Count</button><div class="result" id="out"></div>';
 if(k==='password')body=f('Password length (8–64)','16','number')+'<label class="field"><input type="checkbox" id="symbols" checked> Include symbols</label><button class="primary" id="go">Generate password</button><div class="result" id="out"></div>';
 if(k==='gst')body=f('Amount','1000','number')+f('GST rate (%)','18','number','v2')+'<label class="field">Mode<select id="v3"><option value="add">Add GST</option><option value="remove">Remove GST</option></select></label><button class="primary" id="go">Calculate</button><div class="result" id="out"></div>';
 if(k==='discount')body=f('Original price','1000','number')+f('Discount (%)','20','number','v2')+'<button class="primary" id="go">Calculate</button><div class="result" id="out"></div>';
 if(k==='unit')body='<label class="field">Conversion<select id="v"><option value="km-mi">Kilometres → Miles</option><option value="mi-km">Miles → Kilometres</option><option value="kg-lb">Kilograms → Pounds</option><option value="lb-kg">Pounds → Kilograms</option><option value="c-f">Celsius → Fahrenheit</option><option value="f-c">Fahrenheit → Celsius</option><option value="cm-in">Centimetres → Inches</option><option value="in-cm">Inches → Centimetres</option></select></label>'+f('Value','Enter value','number','v2')+'<button class="primary" id="go">Convert</button><div class="result" id="out"></div>';
 if(k==='json')body='<label class="field">JSON input<textarea id="v" placeholder="{ &quot;hello&quot;: &quot;world&quot; }"></textarea></label><button class="primary" id="go">Format JSON</button><div class="result" id="out"></div>';
 if(k==='url')body='<label class="field">Text<textarea id="v"></textarea></label><button class="primary" id="go">Encode</button> <button class="primary" id="decode">Decode</button><div class="result" id="out"></div>';
 if(k==='color')body='<label class="field">Choose color<input id="v" type="color" value="#8067ff"></label><div class="result" id="out">#8067FF</div>';
 if(k==='dateDiff')body=f('Start date','','date')+f('End date','','date','v2')+'<button class="primary" id="go">Find difference</button><div class="result" id="out"></div>';
 if(k==='bmi')body=f('Weight (kg)','70','number')+f('Height (cm)','170','number','v2')+'<button class="primary" id="go">Calculate BMI</button><div class="result" id="out"></div>';
 if(k==='tip')body=f('Bill amount','1000','number')+f('Tip (%)','10','number','v2')+f('People','2','number','v3')+'<button class="primary" id="go">Split bill</button><div class="result" id="out"></div>';
 if(k==='random')body='<label class="field">Names or items (one per line)<textarea id="v"></textarea></label><button class="primary" id="go">Pick one</button><div class="result" id="out"></div>';
 if(k==='slug')body=f('Title','My awesome page')+'<button class="primary" id="go">Create slug</button><div class="result" id="out"></div>';
 panel.innerHTML='<div class="tool-panel"><h2>'+names[k]+'</h2><p>Simple, useful and free.</p>'+body+'</div>';
 workspace.hidden=false;$('#toolsGrid').hidden=true;$('.section-heading').hidden=true;workspace.scrollIntoView({behavior:'smooth'});
 let v=$('#v'),v2=$('#v2'),v3=$('#v3'),v4=$('#v4'),out=$('#out');
 if(k==='image')v.onchange=()=>{let file=v.files[0];if(file){let im=new Image();im.onload=()=>out.textContent='Name: '+file.name+'\nDimensions: '+im.width+' × '+im.height+' px\nSize: '+(file.size/1024).toFixed(1)+' KB';im.src=URL.createObjectURL(file)}};
 if(k==='color')v.oninput=()=>out.textContent=v.value.toUpperCase();
 panel.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{let t=v.value;out.textContent=b.dataset.case==='upper'?t.toUpperCase():b.dataset.case==='lower'?t.toLowerCase():t.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())});
 if($('#decode'))$('#decode').onclick=()=>{try{out.textContent=decodeURIComponent(v.value)}catch(e){out.textContent='Invalid encoded text'}};
 let go=$('#go');if(go)go.onclick=()=>{
 const a=Number(v?.value),b=Number(v2?.value),c=Number(v3?.value);
 if(k==='qr'){out.innerHTML='';if(!v.value.trim())return out.textContent='Enter text or URL';if(window.QRCode)new QRCode(out,{text:v.value,width:190,height:190});else out.textContent='QR library unavailable. Check internet.'}
 if(k==='age'){if(!v.value)return out.textContent='Select date of birth';let d=new Date(v.value),n=new Date(),y=n.getFullYear()-d.getFullYear(),m=n.getMonth()-d.getMonth(),day=n.getDate()-d.getDate();if(day<0){m--;day+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}if(m<0){y--;m+=12}out.textContent='You are '+y+' years, '+m+' months and '+day+' days old.'}
 if(k==='percent')out.textContent=b?(a/b*100).toFixed(2)+'%':'Enter a non-zero total';
 if(k==='emi'){let r=b/1200,n=c;if(a>0&&n>0){let e=r?a*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):a/n;out.textContent='Monthly EMI: ₹'+e.toFixed(2)+'\nTotal payment: ₹'+(e*n).toFixed(2)}else out.textContent='Enter valid values'}
 if(k==='caption'){let ideas={Attitude:['Born to stand out.','Confidence is my style.','No limits, just goals.'],Professional:['Building ideas into impact.','Focused on growth.','Creating value every day.'],Funny:['Professional overthinker.','Powered by chai.','Loading… please wait.'],Creator:['Creating. Learning. Sharing.','Ideas deserve the spotlight.','Follow the journey.']};out.textContent=ideas[v.value].join('\n')}
 if(k==='resume')out.textContent=v.value+'\n'+v2.value+'\n\nCONTACT\n'+v4.value+'\n\nSKILLS\n'+v3.value+'\n\nPROFILE\nMotivated '+v2.value+' eager to learn and grow.';
 if(k==='words'){let t=v.value.trim(),w=t?t.split(/\s+/).length:0;out.textContent='Words: '+w+'\nCharacters: '+v.value.length+'\nCharacters (no spaces): '+v.value.replace(/\s/g,'').length+'\nReading time: '+Math.max(1,Math.ceil(w/200))+' min'}
 if(k==='password'){let n=Math.max(8,Math.min(64,a||16)),chars='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'+($('#symbols').checked?'!@#$%&*_-+=':'');let arr=new Uint32Array(n);crypto.getRandomValues(arr);out.textContent=Array.from(arr,x=>chars[x%chars.length]).join('')}
 if(k==='gst'){if(a<0||b<0)return out.textContent='Enter valid amounts';let base=v3.value==='add'?a:a/(1+b/100),tax=v3.value==='add'?a*b/100:a-base;out.textContent='Base amount: ₹'+base.toFixed(2)+'\nGST: ₹'+tax.toFixed(2)+'\n'+(v3.value==='add'?'Total: ₹'+(a+tax).toFixed(2):'Amount before GST: ₹'+base.toFixed(2))}
 if(k==='discount'){let saved=a*b/100;out.textContent='You save: ₹'+saved.toFixed(2)+'\nFinal price: ₹'+(a-saved).toFixed(2)}
 if(k==='unit'){let rates={'km-mi':.621371,'mi-km':1.60934,'kg-lb':2.20462,'lb-kg':.453592,'c-f':x=>x*9/5+32,'f-c':x=>(x-32)*5/9,'cm-in':.393701,'in-cm':2.54},r=rates[v.value],result=typeof r==='function'?r(b):b*r;out.textContent='Result: '+result.toFixed(4)}
 if(k==='json'){try{out.textContent=JSON.stringify(JSON.parse(v.value),null,2)}catch(e){out.textContent='Invalid JSON: '+e.message}}
 if(k==='url')out.textContent=encodeURIComponent(v.value);
 if(k==='dateDiff'){if(!v.value||!v2.value)return out.textContent='Select both dates';out.textContent=Math.abs(Math.round((new Date(v2.value)-new Date(v.value))/86400000))+' days'}
 if(k==='bmi'){let bmi=a/Math.pow(b/100,2);out.textContent=bmi>0?'BMI: '+bmi.toFixed(1)+'\nAdult screening range only; interpretation depends on age and other factors.':'Enter valid weight and height'}
 if(k==='tip'){if(a<0||b<0||c<1)return out.textContent='Enter valid values';let total=a*(1+b/100);out.textContent='Total with tip: ₹'+total.toFixed(2)+'\nPer person: ₹'+(total/c).toFixed(2)}
 if(k==='random'){let list=v.value.split(/\n/).map(x=>x.trim()).filter(Boolean);out.textContent=list.length?list[Math.floor(Math.random()*list.length)]:'Enter at least one item'}
 if(k==='slug')out.textContent=v.value.toLowerCase().trim().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 };
}
document.querySelectorAll('.tool-card').forEach(c=>c.onclick=()=>openTool(c.dataset.tool));
$('#backBtn').onclick=()=>{workspace.hidden=true;$('#toolsGrid').hidden=false;$('.section-heading').hidden=false};
$('#searchInput').oninput=e=>{let q=e.target.value.toLowerCase();document.querySelectorAll('.tool-card').forEach(c=>c.hidden=!c.innerText.toLowerCase().includes(q))};
$('#themeToggle').onclick=()=>document.body.classList.toggle('light');
$('#langToggle').onclick=()=>{lang=lang==='en'?'hi':'en';$('#langToggle').textContent=lang==='en'?'हिन्दी':'English';document.querySelectorAll('[data-en]').forEach(e=>e.innerHTML=e.dataset[lang])};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));