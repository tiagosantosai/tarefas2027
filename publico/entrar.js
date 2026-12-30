(()=>{
if(top!==self){document.documentElement.remove();return}
try{if(localStorage.getItem("modo")==="escuro")document.documentElement.dataset.modo="escuro"}catch{}
const API="https://financas-servidor.humanotiago.workers.dev",$=i=>document.getElementById(i),W=SimpleWebAuthnBrowser;
const pede=async(p,c)=>{let r;try{r=await fetch(API+p,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(c||{})})}catch{throw Error("Sem conexão com o servidor. Confira a internet.")}const j=await r.json();if(!r.ok)throw Error(j.erro);return j};
const abre=async token=>{const r=await fetch(API+"/app",{headers:{authorization:"Bearer "+token}});if(!r.ok)throw Error("Não consegui abrir o app. Tente de novo.");const h=await r.text();
  try{localStorage.setItem("cadastrado","1")}catch{}window.__acesso={api:API,token};document.open();document.write(h);document.close()};
const faz=async(f,quieto)=>{document.querySelectorAll("button").forEach(b=>b.disabled=true);$("msg").textContent="";
  try{await f()}catch(e){$("bcad").hidden=false;if(!quieto)$("msg").textContent=e.name==="NotAllowedError"?"A digital não foi confirmada. Tente de novo.":e.name==="InvalidStateError"?"Este aparelho já está cadastrado. Volte e entre com a digital.":e.message}
  document.querySelectorAll("button").forEach(b=>b.disabled=false)};
const entra=async()=>{const {opcoes,bilhete}=await pede("/entrar/opcoes"),resposta=await W.startAuthentication({optionsJSON:opcoes});await abre((await pede("/entrar",{bilhete,resposta})).token)};
$("bent").onclick=()=>faz(entra);
const troca=c=>{$("cad").hidden=!c;$("ent").hidden=c;$("msg").textContent=""};$("bcad").onclick=()=>{troca(true);$("cod").focus()};$("bvol").onclick=()=>troca(false);
$("nome").value=/Android/.test(navigator.userAgent)?"Pixel":/Mac/.test(navigator.userAgent)?"Mac":"Computador";
$("cad").onsubmit=e=>{e.preventDefault();faz(async()=>{const {opcoes,bilhete}=await pede("/cadastrar/opcoes",{codigo:$("cod").value}),resposta=await W.startRegistration({optionsJSON:opcoes});await abre((await pede("/cadastrar",{bilhete,resposta,nome:$("nome").value})).token)})};
if(!window.PublicKeyCredential)$("msg").textContent="Este navegador não aceita entrada com digital. Use o Chrome.";
else{let c;try{c=localStorage.getItem("cadastrado")}catch{}if(c){$("bcad").hidden=true;faz(entra,true)}}
})();
