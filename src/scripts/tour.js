const en = document.documentElement.lang === "en";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const all = selector => [...document.querySelectorAll(selector)];
const one = selector => document.querySelector(selector);
const pressed = (buttons, index) => buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));

function initPreview() {
  const scenes = all(".scene"), dots = all(".dot"), play = one(".play");
  let paused = reduced.matches, visible = false, current = 0, timer;
  function show(i) {
    scenes.forEach((scene,j)=>{
      scene.inert=i!==j;
      scene.setAttribute("aria-hidden",String(i!==j));
    });
    pressed(dots,i);
    one(".tour-caption b").textContent = dots[i].ariaLabel;
    current = i;
  }
  function update() {
    clearInterval(timer);
    play.dataset.paused = String(paused);
    play.ariaLabel = paused ? (en?"Play":"Phát tiếp") : (en?"Pause":"Tạm dừng");
    if (!paused && visible && !document.hidden) timer=setInterval(()=>show((current+1)%dots.length),4000);
  }
  play.onclick = ()=>{ paused=!paused; update() };
  dots.forEach((dot,i)=>dot.onclick=()=>{ paused=true; show(i); update() });
  one(".hero-visual").addEventListener("focusin",e=>{
    if(e.target.closest(".scene")) {paused=true;update()}
  });
  document.addEventListener("visibilitychange",update);
  reduced.onchange = ()=>{ paused=reduced.matches; update() };
  new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; update() }).observe(one(".hero-visual"));
  update();
}

function initTour() {
  const tabs=all("[data-tab]"), panels=all("[data-panel]"), list=one(".showcase-tabs");
  const vertical=matchMedia("(min-width: 961px)");
  const orientation=()=>list.setAttribute("aria-orientation",vertical.matches?"vertical":"horizontal");
  orientation();
  vertical.addEventListener("change",orientation);
  let selected=0;
  function choose(index,focus=false){
    const next=(index+tabs.length)%tabs.length;
    const from=tabs[selected].getBoundingClientRect();
    selected=next;
    tabs.forEach((tab,i)=>{
      const active=selected===i;
      tab.classList.toggle("is-active",active);
      tab.setAttribute("aria-selected",String(active));
      tab.tabIndex=active?0:-1;
      panels[i].classList.toggle("is-active",active);
      panels[i].inert=!active;
    });
    const tab=tabs[next], to=tab.getBoundingClientRect();
    if(!reduced.matches && vertical.matches) tab.animate([{transform:"translateY("+(from.top-to.top)+"px)"},{transform:"none"}],{duration:200,easing:"ease-out"});
    if(focus) tab.focus({preventScroll:true});
    if(!vertical.matches) list.scrollTo({left:list.scrollLeft+to.left-list.getBoundingClientRect().left+(to.width-list.clientWidth)/2,behavior:reduced.matches?"instant":"smooth"});
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>choose(i);
    tab.onkeydown=e=>{
      const keys={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1};
      if(vertical.matches) Object.assign(keys,{ArrowDown:i+1,ArrowUp:i-1});
      if(Object.hasOwn(keys,e.key)){e.preventDefault();choose(keys[e.key],true)}
    };
  });
  const stage=one(".showcase-stage");
  let start;
  stage.addEventListener("touchstart",e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  stage.addEventListener("touchend",e=>{
    if(!start || e.touches.length)return;
    const dx=start.clientX-e.changedTouches[0].clientX,dy=start.clientY-e.changedTouches[0].clientY;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6)choose(selected+Math.sign(dx));
    start=null;
  });
}

function initDemo(){
  const options=all(".demo-options button"), pages=all(".lab-page");
  options.forEach((btn,i)=>btn.onclick=()=>{
    pressed(options,i);
    pages.forEach((page,j)=>page.hidden=j!==i);
    if(i===3) drawChart();
  });
  const slider=one(".compare-photo input");
  slider.oninput=()=>slider.parentElement.style.setProperty("--edge",slider.value+"%");
  const plan=one(".floorplan"), pins=all(".pin"), info=all(".pin-info");
  let pin=0, zoom=1;
  function adjust(){
    plan.style.transformOrigin=pins[pin].style.left+" "+pins[pin].style.top;
    plan.style.transform="scale("+zoom+")";
    pins.forEach(el=>el.style.setProperty("--inverse",1/zoom));
  }
  pins.forEach((button,i)=>button.onclick=()=>{
    pressed(pins,i);pin=i;
    info.forEach((panel,j)=>panel.hidden=j!==i);
    adjust();
  });
  all(".zoom-tools button").forEach((button,i)=>button.onclick=()=>{
    zoom=i===1?1:Math.min(2.5,Math.max(1,zoom+(i===2 ? 0.5 : -0.5)));
    adjust();
  });
  const paper=one("#paper"), photo=one("#sample-photo");
  function preview(){
    paper.querySelector(":scope > img").src="/demo/"+photo.value+".webp";
    paper.querySelector("strong").textContent=photo.selectedOptions[0].textContent;
    paper.querySelector("header img").hidden=!one("#sample-logo").checked;
    paper.classList.toggle("technical",one("#sample-layout").selectedIndex===1);
    if(!reduced.matches)paper.animate([{opacity:.5,transform:"translateY(8px)"},{opacity:1,transform:"none"}],250);
  }
  all(".report-demo select,.report-demo input").forEach(el=>el.onchange=preview);
  one("#print-report").onclick=async()=>{
    await paper.querySelector(":scope > img").decode();
    document.body.classList.add("printing");
    window.print();
  };
  window.addEventListener("afterprint",()=>document.body.classList.remove("printing"));
  const series=[[18,26,31,24],[12,17,21,20],[40,58,67,65]];
  const metric=one("#metric"), chart=one(".bars");
  function drawChart(){
    const k=metric.selectedIndex, values=series[k];
    chart.replaceChildren();
    one(".chart-key").hidden=k!==2;
    values.forEach((value,i)=>{
      const column=document.createElement("div");
      const profit=value-series[0][i]-series[1][i];
      const label=document.createElement("b");
      label.textContent=k===2?value+" / "+profit:String(value);
      const bar=document.createElement("span");
      bar.style.height=value/Math.max(...values)*100+"%";
      if(k===2)bar.style.setProperty("--profit",100*profit/value+"%");
      column.append(label,bar,(en?"M":"T")+(i+1));
      chart.append(column);
    });
  }
  metric.onchange=drawChart;
}

initPreview();
initTour();
initDemo();
if(!reduced.matches){
  const counter=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    counter.disconnect();
    for(const node of all(".stat-value")){
      const total=Number(node.textContent);
      if(!total)continue;
      const start=performance.now();
      function tick(time){
        const part=Math.min(1,Math.max(0,(time-start)/850));
        node.textContent=String(Math.round(total*(1-(1-part)**3)));
        if(part<1)requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  });
  counter.observe(one(".stats-bar"));
}
