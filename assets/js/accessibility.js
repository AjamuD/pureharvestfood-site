(function () {
 'use strict';
 const toggle=document.getElementById('mobile-menu-button'), menu=document.getElementById('mobile-menu');
 if(toggle&&menu){
  function setOpen(open){menu.classList.toggle('hidden',!open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');}
  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  menu.addEventListener('keydown',event=>{if(event.key==='Escape'){setOpen(false);toggle.focus();}});
  menu.addEventListener('click',event=>{if(event.target.closest('a'))setOpen(false);});
 }
 document.querySelectorAll('.custom-checkbox').forEach(box=>{
  box.setAttribute('role','checkbox');box.tabIndex=0;
  box.setAttribute('aria-label',box.nextElementSibling?.textContent.trim()||'Select category');
  const sync=()=>box.setAttribute('aria-checked',String(box.classList.contains('checked')));
  sync();new MutationObserver(sync).observe(box,{attributes:true,attributeFilter:['class']});
  box.addEventListener('keydown',event=>{if(event.key===' '||event.key==='Enter'){event.preventDefault();box.click();}});
 });
 document.querySelectorAll('.slide').forEach(slide=>{
  const sync=()=>{const active=slide.classList.contains('active');slide.inert=!active;slide.setAttribute('aria-hidden',String(!active));};
  sync();new MutationObserver(sync).observe(slide,{attributes:true,attributeFilter:['class']});
 });
 document.querySelectorAll('[role="dialog"]').forEach(dialog=>{
  const sync=()=>{
   const open=!dialog.classList.contains('hidden')&&getComputedStyle(dialog).display!=='none';
   let child=dialog;
   while(child.parentElement&&child.parentElement!==document.documentElement){
    Array.from(child.parentElement.children).forEach(sibling=>{if(sibling!==child&&!['SCRIPT','STYLE','LINK'].includes(sibling.tagName))sibling.inert=open;});
    child=child.parentElement;
   }
  };
  new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['class','style']});
 });
}());
