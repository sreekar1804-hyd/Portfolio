// Add verified public details between the quotes before publishing.
const email = "";
const github = "";
for(const [url,label] of [[email && 'mailto:'+email,'Email me'],[github,'GitHub ↗']]){
 if(url){const link=document.createElement('a');link.href=url;link.textContent=label;link.className='button';document.querySelector('#contact').append(link)}
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('enter');observer.unobserve(e.target)}
 }))
 document.querySelectorAll('article,#about,.facts').forEach(el=>observer.observe(el))
}
