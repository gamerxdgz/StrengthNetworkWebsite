document.body.classList.add("loading");
const loader=document.querySelector("#loader");
window.addEventListener("load",()=>{setTimeout(()=>{loader?.classList.add("done");document.body.classList.remove("loading")},450)});
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".desktop-nav");
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false")}));
const toast=document.querySelector(".toast");
let toastTimer;
function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2100)}
document.querySelectorAll("[data-copy]").forEach(button=>button.addEventListener("click",async()=>{const value=button.dataset.copy;try{await navigator.clipboard.writeText(value);button.classList.add("copied");button.innerHTML='COPIED <span>✓</span>';showToast("Server address copied to clipboard");setTimeout(()=>{button.classList.remove("copied");button.innerHTML='COPY <span>↗</span>'},1700)}catch{showToast("Copy isn't available here — select the address manually.")}}));
const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver"in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});revealItems.forEach(item=>observer.observe(item))}else{revealItems.forEach(item=>item.classList.add("visible"))}
const sections=[...document.querySelectorAll("main section[id]")];const navLinks=[...document.querySelectorAll(".desktop-nav a")];if("IntersectionObserver"in window){const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id))}}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(section=>activeObserver.observe(section))}
