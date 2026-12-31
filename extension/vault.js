/* MailApplyForge — encrypted local connection + verified public resume index. */
const ForgeVault=(()=>{
 const VAULT='maf.vault.v1', SESSION='maf.session.v1', PREFIX='maf.resume.v1.';
 const ITERATIONS=600000, encoder=new TextEncoder(), decoder=new TextDecoder();
 const tokenPattern=/^github_pat_[A-Za-z0-9_]+$/;
 const $=id=>document.getElementById(id);
 let saved=false, sessionToken='', entries=[], activeHash='', working=false, ready=false;
 const hasStorage=()=>typeof chrome!=='undefined'&&!!chrome.runtime?.id&&!!chrome.storage?.local&&!!chrome.storage?.session;
 const to64=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)));
 const from64=value=>Uint8Array.from(atob(value),c=>c.charCodeAt(0));
 async function key(password,salt){
  const base=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITERATIONS,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 }
 const aad=encoder.encode('MailApplyForge:vault:1:sriramgg/MailApplyForge');
 async function encryptToken(token,password){
  if(!tokenPattern.test(token)||password.length<12)throw Error('Use a fine-grained token and a password with at least 12 characters.');
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},await key(password,salt),encoder.encode(token));
  return {version:1,iterations:ITERATIONS,salt:to64(salt),iv:to64(iv),ciphertext:to64(ciphertext)};
 }
 async function decryptToken(record,password){
  if(record?.version!==1||record.iterations!==ITERATIONS)throw Error('Unsupported vault format.');
  const salt=from64(record.salt),iv=from64(record.iv);
  if(salt.length!==16||iv.length!==12)throw Error('Invalid vault record.');
  const token=decoder.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad},await key(password,salt),from64(record.ciphertext)));
  if(!tokenPattern.test(token))throw Error('Invalid stored token.');
  return token;
 }
 function message(text,error=false){$('vaultStatus').textContent=text;$('vaultStatus').className='resume-link-hint'+(error?' warn':'')}
 function libraryMessage(text,error=false){$('libraryStatus').textContent=text;$('libraryStatus').className='resume-link-hint'+(error?' warn':'')}
 function cleanEntry(e){
  if(!e||!(/^[a-f0-9]{64}$/).test(e.hash)||typeof e.filename!=='string')return null;
  return {hash:e.hash,filename:e.filename.replace(/[\x00-\x1f\x7f/\\]/g,'_').slice(0,160)||'Resume.pdf',verifiedAt:Number(e.verifiedAt)||0};
 }
 function controls(){
  if(!$('vaultStatus'))return;
  const enabled=hasStorage()&&ready&&!working&&!globalThis.mafPublishBusy?.();
  $('vaultSave').disabled=!enabled;$('vaultUnlock').disabled=!enabled||!saved||!!sessionToken;
  $('vaultRemove').disabled=!enabled||!saved;
  $('forgetToken').disabled=working||!!globalThis.mafPublishBusy?.();
  $('vaultPassword').disabled=!enabled;$('vaultConfirm').disabled=!enabled;
  $('vaultUnlock').hidden=!saved||!!sessionToken;
  $('vaultRemove').hidden=!saved;
  $('vaultConfirmWrap').hidden=saved;
  $('vaultSave').hidden=saved;
  $('vaultPasswordWrap').hidden=saved&&!!sessionToken;
  $('vaultState').textContent=sessionToken?'Connected · browser session unlocked':saved?'Saved connection · locked':'No saved connection';
  const connected=!!sessionToken||tokenPattern.test($('publishToken').value.trim());
  $('connectionSummary').textContent=connected?'GitHub connected':saved?'GitHub locked · unlock to publish':'GitHub not connected · set up once';
  $('connectionDot').className='connection-dot'+(connected?' ready':'');
  globalThis.mafResumeControls?.();
  $('libraryUse').disabled=!enabled||!$('librarySelect').value;
  $('libraryForget').disabled=!enabled||!$('librarySelect').value;
  $('libraryFind').disabled=!enabled||!activeHash;
 }
 function updateOptions(){
  const select=$('librarySelect'),previous=select.value;
  select.replaceChildren();
  const empty=document.createElement('option');empty.value='';empty.textContent=entries.length?'Choose a saved resume':'No saved resumes yet';select.append(empty);
  for(const e of entries){const opt=document.createElement('option');opt.value=e.hash;opt.textContent=e.filename+' · '+e.hash.slice(0,8);select.append(opt)}
  if(entries.some(e=>e.hash===activeHash))select.value=activeHash;
  else if(entries.some(e=>e.hash===previous))select.value=previous;
  controls();
 }
 async function reloadLibrary(){
  const all=await chrome.storage.local.get(null);
  entries=Object.entries(all).filter(([k])=>k.startsWith(PREFIX)).map(([,v])=>cleanEntry(v)).filter(Boolean).sort((a,b)=>b.verifiedAt-a.verifiedAt);
  updateOptions();
 }
 async function saveEntry(hash,filename){
  if(!hasStorage())return;
  const e=cleanEntry({hash,filename,verifiedAt:Date.now()});if(!e)return;
  await chrome.storage.local.set({[PREFIX+e.hash]:e});await reloadLibrary();
 }
 function selectedHash(hash){activeHash=hash||'';updateOptions();if(hash&&entries.some(e=>e.hash===hash))libraryMessage('Matching saved resume found. Use it without a token or upload.');else if(hash)libraryMessage('New PDF ready. Publish to create a verified link.');else libraryMessage('Select a saved resume or choose a new PDF.')}
 async function run(action){if(working||!ready)return;working=true;controls();try{await action()}catch{message('The operation failed. Check your password or browser storage and try again.',true)}finally{working=false;controls()}}
 async function sessionSet(token){await chrome.storage.session.set({[SESSION]:token});sessionToken=token}
 async function lock(){await chrome.storage.session.remove(SESSION);sessionToken='';$('publishToken').value='';$('vaultPassword').value='';$('vaultConfirm').value='';message('Connection locked; encrypted token remains saved.')}
 async function init(){
  if(!hasStorage()){message('Install the Edge/Chrome extension to use the vault.',true);return}
  try{
   if(chrome.storage.local.setAccessLevel)await chrome.storage.local.setAccessLevel({accessLevel:'TRUSTED_CONTEXTS'});
   if(chrome.storage.session.setAccessLevel)await chrome.storage.session.setAccessLevel({accessLevel:'TRUSTED_CONTEXTS'});
   const local=await chrome.storage.local.get(VAULT),session=await chrome.storage.session.get(SESSION);
   saved=!!local[VAULT];sessionToken=saved&&tokenPattern.test(session[SESSION]||'')?session[SESSION]:'';
   await reloadLibrary();ready=true;
   chrome.storage.onChanged.addListener((changes,area)=>{
    if(area==='session'&&changes[SESSION]){sessionToken=tokenPattern.test(changes[SESSION].newValue||'')?changes[SESSION].newValue:'';controls()}
    if(area==='local'&&changes[VAULT]){saved=!!changes[VAULT].newValue;controls()}
    if(area==='local'&&Object.keys(changes).some(k=>k.startsWith(PREFIX)))reloadLibrary().catch(()=>{});
   });
   message(sessionToken?'Connection ready. No need to paste the token again this browser session.':saved?'Enter your master password once to unlock.':'Enter your GitHub token and create a master password to remember it.');
  }catch{message('Browser storage unavailable. You can still use a token manually.',true)}
  controls();
 }
 function bind(){
  $('vaultSave').onclick=()=>run(async()=>{
   const token=$('publishToken').value.trim(),password=$('vaultPassword').value;
   if(!tokenPattern.test(token)){message('Paste your fine-grained GitHub token first.',true);return}
   if(password.length<12||password!==$('vaultConfirm').value){message('Use at least 12 characters and confirm the same master password.',true);return}
   const record=await encryptToken(token,password);
   await chrome.storage.local.set({[VAULT]:record});saved=true;await sessionSet(token);
   $('publishToken').value='';$('vaultPassword').value='';$('vaultConfirm').value='';
   message('Encrypted connection saved. Unlock once after restarting the browser.');
  });
  $('vaultUnlock').onclick=()=>run(async()=>{
   try{const result=await chrome.storage.local.get(VAULT),token=await decryptToken(result[VAULT],$('vaultPassword').value);await sessionSet(token);message('Unlocked for this browser session.');}
   catch{message('Incorrect master password or damaged vault. No connection unlocked.',true)}
   finally{$('vaultPassword').value=''}
  });
  $('forgetToken').onclick=()=>{if(ready)return run(lock);$('publishToken').value='';$('vaultPassword').value='';$('vaultConfirm').value='';message('Token cleared from this tab.');};
  $('vaultRemove').onclick=()=>run(async()=>{
   if(!confirm('Remove the encrypted GitHub connection from this browser? Published resumes will not be deleted.'))return;
   await lock();await chrome.storage.local.remove(VAULT);saved=false;message('Saved connection removed. You can connect a new token.');
  });
  $('librarySelect').onchange=controls;
  $('libraryUse').onclick=()=>globalThis.mafUseResume?.($('librarySelect').value);
  $('libraryFind').onclick=()=>globalThis.mafFindResume?.(activeHash);
  $('libraryForget').onclick=()=>run(async()=>{
   const hash=$('librarySelect').value;if(!entries.some(e=>e.hash===hash))return;
   if(!confirm('Remove this entry from your local library? The public GitHub PDF and previous email links will remain.'))return;
   await chrome.storage.local.remove(PREFIX+hash);await reloadLibrary();libraryMessage('Local entry removed. Public file unchanged.');
  });
  init();
 }
 return {bind,controls,token:()=>sessionToken,saveEntry,selectedHash,entry:hash=>entries.find(e=>e.hash===hash),libraryMessage,encryptToken,decryptToken};
})();
