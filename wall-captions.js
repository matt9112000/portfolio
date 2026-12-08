window.addEventListener('load',()=>document.querySelectorAll('#pass figcaption').forEach(c=>{c.textContent=c.textContent.replace(/^\s*0[123]\s*[\/／·.｜|—-]?\s*/,'')}));
document.querySelector('#pass .story figure:first-child p')?.remove();
