let notes=JSON.parse(localStorage.getItem('era-notes')||'[]'),editing=null;
const $=id=>document.getElementById(id);
function persist(){localStorage.setItem('era-notes',JSON.stringify(notes));}
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){const q=$('search').value.trim().toLowerCase();const shown=notes.filter(n=>!q||(n.title+' '+n.body).toLowerCase().includes(q)).sort((a,b)=>(b.pinned-a.pinned)||(b.updated-a.updated));
 $('list').innerHTML=shown.length?shown.map(n=>'<article class="note"><h3>'+(n.pinned?'★ ':'')+esc(n.title)+'</h3><p>'+esc(n.body)+'</p><small>'+new Date(n.updated).toLocaleString()+'</small><div class="row"><button data-act="pin" data-id="'+n.id+'">'+(n.pinned?'Unpin':'★ Pin')+'</button><button class="ghost" data-act="edit" data-id="'+n.id+'">Edit</button><button class="ghost" data-act="del" data-id="'+n.id+'">Delete</button></div></article>').join(''):'<p class="muted">No notes yet. Write your first note above.</p>';
 $('list').querySelectorAll('button').forEach(b=>b.onclick=()=>act(b.dataset.act,+b.dataset.id));}
function act(kind,id){const n=notes.find(v=>v.id===id);if(!n)return;
 if(kind==='pin'){n.pinned=!n.pinned;persist();render();}
 if(kind==='del'){notes=notes.filter(v=>v.id!==id);persist();render();$('msg').textContent='Note deleted.';}
 if(kind==='edit'){editing=id;$('title').value=n.title;$('body').value=n.body;$('saveBtn').textContent='✓ Update Note';window.scrollTo({top:0,behavior:'smooth'});}}
$('saveBtn').onclick=()=>{const title=$('title').value.trim(),body=$('body').value.trim();if(!title&&!body){$('msg').textContent='Write a title or note first.';return;}
 if(editing){const n=notes.find(v=>v.id===editing);n.title=title||'Untitled';n.body=body;n.updated=Date.now();editing=null;$('saveBtn').textContent='✓ Save Note';$('msg').textContent='✓ Note updated.';}
 else{notes.unshift({id:Date.now(),title:title||'Untitled',body:body,pinned:false,updated:Date.now()});$('msg').textContent='✓ Note saved in this browser.';}
 $('title').value='';$('body').value='';persist();render();};
$('clearBtn').onclick=()=>{$('title').value='';$('body').value='';editing=null;$('saveBtn').textContent='✓ Save Note';};
$('search').oninput=render;
$('exportBtn').onclick=()=>{if(!notes.length){$('msg').textContent='No notes to export yet.';return;}const text=notes.map(n=>'# '+n.title+'\n'+n.body+'\n').join('\n---\n\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='era-notes.txt';a.click();URL.revokeObjectURL(a.href);};
render();
