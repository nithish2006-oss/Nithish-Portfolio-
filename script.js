const roles=["web applications.","backend services.","data-driven solutions."];
let roleIndex=0;
const roleNode=document.getElementById("rotatingRole");
setInterval(()=>{roleIndex=(roleIndex+1)%roles.length;roleNode.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(8px)"}],{duration:180,fill:"forwards"}).onfinish=()=>{roleNode.textContent=roles[roleIndex];roleNode.animate([{opacity:0,transform:"translateY(-8px)"},{opacity:1,transform:"translateY(0)"}],{duration:220,fill:"forwards"});};},2600);
const menuBtn=document.getElementById("menuBtn"),nav=document.getElementById("nav");
menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".section-kicker,.section-heading-row,.about-grid,.quick-facts,.skill-group,.project,.timeline-item,.contact-content").forEach(el=>{el.classList.add("reveal");observer.observe(el);});
