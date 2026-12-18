document.documentElement.classList.add('js');
/* ===== EDIT HERE: contact details used by the enquiry form ===== */
var CFG={email:"oakandivyinteriordesign@gmail.com",phone:"+16309652440",
  mapQuery:"Houston, TX"};
var $=function(s,r){return(r||document).querySelector(s)};
var $$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};

/* Image fallback: a missing file leaves a neutral block instead of a broken icon */
$$(".im img").forEach(function(i){i.addEventListener("error",function(){i.style.display="none"})});

/* Header + mobile menu */
var hd=$("#hd"),lk=$("#lk"),bg=$("#bg");
function sc(){hd.classList.toggle("solid",scrollY>40)}sc();addEventListener("scroll",sc,{passive:true});
function cl(){lk.classList.remove("open");bg.setAttribute("aria-expanded","false")}
bg.onclick=function(){bg.setAttribute("aria-expanded",lk.classList.toggle("open"))};
lk.addEventListener("click",function(e){if(e.target.closest("a"))cl()});
addEventListener("keydown",function(e){if(e.key==="Escape")cl()});

/* Filters (projects page + portfolio page) */
$$(".filters[data-target]").forEach(function(fl){
  var box=$(fl.dataset.target);if(!box)return;
  function layout(){ /* keep the editorial wide/narrow rhythm after filtering */
    if(!box.classList.contains("pj"))return;
    $$(".pc:not([hidden])",box).forEach(function(c,i){c.classList.toggle("w",i%4===0||i%4===3)});
  }
  fl.addEventListener("click",function(e){
    var b=e.target.closest("button");if(!b)return;
    $$("button",fl).forEach(function(x){x.setAttribute("aria-pressed",x===b)});
    var f=b.dataset.f;
    $$("[data-cat]",box).forEach(function(it){it.hidden=!(f==="all"||it.dataset.cat.split(" ").indexOf(f)>-1)});
    layout();
    var n=$(".count");if(n)n.textContent=$$("[data-cat]:not([hidden])",box).length+" images";
  });
});

/* Lightbox (any .gal gallery) */
var lb=$("#lb");
if(lb){
  var items=[],k=0,tx=0,li=$("#li");
  function show(n){k=(n+items.length)%items.length;var b=items[k];
    li.style.display="";li.style.maxWidth="";li.src=b.dataset.full;li.alt=b.dataset.alt;
    li.onload=function(){li.style.maxWidth=li.naturalWidth+"px"};
    $("#lc").textContent=b.dataset.alt+" ("+(k+1)+"/"+items.length+")"}
  $$(".gal,.lbscope").forEach(function(g){g.addEventListener("click",function(e){
    var b=e.target.closest("button[data-full]");if(!b)return;
    items=$$("button[data-full]",g).filter(function(x){return!x.hidden});
    show(items.indexOf(b));lb.showModal()})});
  lb.querySelector(".x").onclick=function(){lb.close()};
  lb.querySelector(".p").onclick=function(){show(k-1)};
  lb.querySelector(".n").onclick=function(){show(k+1)};
  lb.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")show(k-1);if(e.key==="ArrowRight")show(k+1)});
  lb.addEventListener("touchstart",function(e){tx=e.touches[0].clientX},{passive:true});
  lb.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(k+(d<0?1:-1))});
  lb.addEventListener("click",function(e){if(e.target===lb||e.target.classList.contains("lb"))lb.close()});
}

/* Enquiry form -> opens the visitor's email app with the details filled in */
var ef=$("#ef");
if(ef){
  function chk(el,ok,m){el.setAttribute("aria-invalid",!ok);el.parentNode.querySelector(".err").textContent=ok?"":m;return ok}
  var svc=new URLSearchParams(location.search).get("service");
  if(svc){var sel=$("#t");$$("option",sel).forEach(function(o){if(o.value===svc)sel.value=svc})}
  ef.onsubmit=function(e){e.preventDefault();
    var n=$("#n"),p=$("#p"),m=$("#e"),r=$("#r");
    var ok=[chk(n,n.value.trim().length>=2,"Please enter your name."),
      chk(p,!p.value||/^[+\d][\d\s().-]{6,18}$/.test(p.value.trim()),"Please enter a valid phone number."),
      chk(m,/^\S+@\S+\.\S+$/.test(m.value.trim()),"Please enter a valid email."),
      chk(r,r.value.trim().length>=10,"Please add a few details.")].every(Boolean);
    if(!ok)return;
    var body="Hello oak + ivy,\n\nName: "+n.value.trim()+"\nPhone: "+(p.value.trim()||"-")+"\nEmail: "+m.value.trim()+
      "\nProject type: "+$("#t").value+"\nProject location: "+($("#l").value||"-")+"\nBudget: "+$("#b").value+
      "\n\nAbout the project:\n"+r.value.trim();
    location.href="mailto:"+CFG.email+"?subject="+encodeURIComponent("Project enquiry: "+$("#t").value)+"&body="+encodeURIComponent(body);
    $("#msg").textContent="Your email app is opening with your details. Your enquiry is only sent once you press send there.";
  };
}

/* Map */
if($("#mp")){
  var e=encodeURIComponent(CFG.mapQuery);
  $("#mp").src="https://www.google.com/maps?q="+e+"&output=embed";
  $("#dir").href="https://www.google.com/maps/dir/?api=1&destination="+e;
  $("#opn").href="https://www.google.com/maps/search/?api=1&query="+e;
  $("#mt").onclick=function(){var l=$("#visit").classList.toggle("light");this.setAttribute("aria-pressed",l)};
}

/* Parallax on full-screen image sections */
var px=$$(".fs>.im img");
function par(){px.forEach(function(i){var b=i.parentNode.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;i.style.transform="translateY("+(b.top*-.1)+"px) scale(1.2)"})}
if(!matchMedia("(prefers-reduced-motion:reduce)").matches){addEventListener("scroll",par,{passive:true});par()}

/* Scroll reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
$$(".rv").forEach(function(el){io.observe(el)});

/* Theme toggle (light / dark). Choice is remembered; first visit follows the device setting. */
(function(){
  var root=document.documentElement,tt=$("#tt"),mq=matchMedia("(prefers-color-scheme:light)");
  function saved(){try{return localStorage.getItem("oi-theme")}catch(e){return null}}
  function apply(t){
    root.setAttribute("data-theme",t);
    if(tt)tt.setAttribute("aria-label",t==="light"?"Switch to dark mode":"Switch to light mode");
    var m=$('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"#faf7f2":"#0b1018");
  }
  apply(root.getAttribute("data-theme")||(mq.matches?"light":"dark"));
  if(tt)tt.addEventListener("click",function(){
    var n=root.getAttribute("data-theme")==="light"?"dark":"light";
    root.classList.add("tsw");apply(n);
    try{localStorage.setItem("oi-theme",n)}catch(e){}
    setTimeout(function(){root.classList.remove("tsw")},450);
  });
  if(mq.addEventListener)mq.addEventListener("change",function(e){if(!saved())apply(e.matches?"light":"dark")});
})();
