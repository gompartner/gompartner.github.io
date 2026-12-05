(function(){
  var hd=document.querySelector(".hd"),top=document.body.dataset.top==="1";
  function solid(){hd.classList.toggle("solid",!top||scrollY>40)}
  addEventListener("scroll",solid,{passive:true});solid();
  document.querySelector(".burger").addEventListener("click",function(){var o=hd.classList.toggle("open");this.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""});
  var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!("IntersectionObserver" in window)||still){document.querySelectorAll(".rv").forEach(function(e){e.classList.add("in")});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add("in");io.unobserve(e.target);
    e.target.querySelectorAll("[data-n]").forEach(function(b){var to=+b.dataset.n,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/900);b.firstChild.nodeValue=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})})},{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".rv").forEach(function(e,i){e.style.transitionDelay=(e.dataset.d||0)+"ms";io.observe(e)});
})();
