const en = document.documentElement.lang === "en";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
one("#up").onclick=()=>window.scrollTo({top:0,behavior:reduced.matches?"instant":"smooth"});

const viewer=one("#viewer");
const full=viewer.querySelector("img");
const closeViewer=()=>{
  if(reduced.matches || !viewer.open) return viewer.close();
  viewer.animate([{opacity:1,transform:"scale(1)"},{opacity:0,transform:"scale(.94)"}],200).finished.then(()=>viewer.close());
};
viewer.querySelector("button").onclick=closeViewer;
viewer.onclick=e=>{if(e.target===viewer)closeViewer()};
viewer.oncancel=e=>{e.preventDefault();closeViewer()};
all(".showcase-device img,.tablet-frame img,.prose img,.feature-shot,.hero-visual .scene img").forEach(img=>{
  if(img.closest("a,button"))return;
  const trigger=document.createElement("button");
  trigger.type="button";
  trigger.className="enlarge";
  trigger.ariaLabel=(en?"Enlarge image — ":"Phóng to ảnh — ")+img.alt;
  img.before(trigger);
  trigger.append(img);
  trigger.onclick=()=>{
    if(img.closest(".hero-visual") && one(".play").dataset.paused==="false")one(".play").click();
    full.src=img.dataset.full||img.currentSrc||img.src;
    full.alt=img.alt;
    viewer.querySelector("p").textContent=img.alt;
    const box=img.getBoundingClientRect();
    viewer.showModal();
    if(!reduced.matches)viewer.animate([
      {opacity:0,transform:"translate("+(box.left+box.width/2-innerWidth/2)+"px,"+(box.top+box.height/2-innerHeight/2)+"px) scale(.55)"},
      {opacity:1,transform:"none"}
    ],{duration:280,easing:"ease-out"});
  };
});

const search=one(".search-box");
if(search){
  const normal=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replaceAll("đ","d");
  const items=all("[data-search],.faq-item").map(el=>({
    el, title:normal(el.querySelector("h2,summary")?.textContent||""),
    text:normal(el.textContent+" "+(el.dataset.search||""))
  }));
  search.parentElement.hidden=false;
  search.oninput=()=>{
    const query=normal(search.value.trim()).replace(/mat mang|khong co mang|khong co song|no internet|no signal/g,"offline");
    const words=query.split(/\s+/);
    let count=0;
    items.forEach(({el,title,text})=>{
      const score=title.includes(query)?0:text.includes(query)?1:2;
      el.style.order=query?String(score):"";
      el.hidden=!words.every(word=>text.includes(word));
      if(!el.hidden){
        count++;
        el.classList.add("is-visible");
      }
    });
    search.nextElementSibling.textContent=count ? count+(en?" results":" kết quả") : (en?"No matches. Try another keyword.":"Không có kết quả. Hãy thử từ khóa khác.");
  };
  search.oninput();
}
const mail=one(".copy-mail");
if(mail){
  mail.hidden=false;
  mail.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(mail.dataset.email);
      mail.textContent=en?"Copied":"Đã sao chép";
    }catch{
      const selection=getSelection();
      selection.selectAllChildren(one('main a[href^="mailto:"]'));
      mail.textContent=en?"Select Copy":"Chọn Sao chép";
    }
  };
}
all(".plan-option select").forEach(select=>{
  select.onchange=()=>select.nextElementSibling.textContent=select.value+" GB Cloud";
  select.onchange();
});
const compare=one(".small-comparison select");
if(compare){
  compare.onchange=()=>one(".compare-table").classList.toggle("team",compare.selectedIndex===1);
  compare.onchange();
  compare.parentElement.parentElement.classList.add("enabled");
}
const platforms=all(".platform-grid article");
if(platforms.length===3){
  const ua=navigator.userAgent;
  const index=/Android/i.test(ua)?0:/Windows/i.test(ua)?1:/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua) && navigator.maxTouchPoints>1)?2:-1;
  if(index>=0){
    const card=platforms[index];
    card.parentElement.prepend(card);
    card.classList.add("detected");
    const note=document.createElement("strong");
    note.className="platform-match";
    note.textContent=en?"Your platform":"Nền tảng của bạn";
    card.prepend(note);
  }
}
