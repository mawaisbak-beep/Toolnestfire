const f=document.getElementById('f'),o=document.getElementById('out');
async function go(){const v={};f.querySelectorAll('[id]').forEach(e=>v[e.id]=e.type=='file'?e.files[0]:e.value);try{const r=String(await run(v));o.textContent=/NaN|Infinity/.test(r)?'Fill in all fields with valid values.':r}catch(e){o.textContent='Error: '+e.message}}
f.addEventListener('input',()=>{if(!f.querySelector('[type=file]'))go()});
document.getElementById('go').onclick=go;
document.getElementById('cp').onclick=e=>{navigator.clipboard.writeText(o.textContent);e.target.textContent='Copied';setTimeout(()=>e.target.textContent='Copy result',1500)};