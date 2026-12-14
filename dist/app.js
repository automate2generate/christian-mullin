const tabs=[...document.querySelectorAll('[role=tab]')];
function activate(tab,focus=false){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',active);t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});if(focus)tab.focus();history.replaceState(null,'',tab.id==='tab-football'?'#football':'#wrestling');}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',e=>{let idx;if(e.key==='ArrowRight'||e.key==='ArrowLeft')idx=1-i;else if(e.key==='Home')idx=0;else if(e.key==='End')idx=1;else return;e.preventDefault();activate(tabs[idx],true);});});
if(location.hash==='#football')activate(tabs[1]);
for(const a of document.querySelectorAll('a[href="#results"],a[href="#film"]'))a.addEventListener('click',()=>{activate(tabs[0]);});
document.getElementById('more').addEventListener('click',e=>{const grid=document.querySelector('.videos');const expanded=grid.classList.toggle('expanded');e.currentTarget.textContent=expanded?'Show featured videos':'Show all 15 match videos';e.currentTarget.setAttribute('aria-expanded',expanded);});
const dialog=document.getElementById('social-dialog');for(const b of document.querySelectorAll('.pending'))b.addEventListener('click',()=>{document.getElementById('dialog-title').textContent=b.dataset.network+' profile';dialog.showModal();});
