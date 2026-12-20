const menuButton=document.querySelector('.menu-btn');const nav=document.querySelector('.main-nav');if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰'}))}
const current=(location.pathname.split('/').pop()||'index.html').replace('.html','');document.querySelectorAll('.main-nav a[data-page]').forEach(a=>{if(a.dataset.page===current||(current==='index'&&a.dataset.page==='home'))a.classList.add('active')});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
/* Publication numbers: the list is newest first, so numbering starts from the bottom (oldest visible paper = No. 1).
   Numbers are renumbered when a year filter is applied. */
const renumberPubs=()=>{let n=0;[...document.querySelectorAll('.pub')].reverse().forEach(pub=>{const label=pub.querySelector('.pub-year');if(!label)return;if(pub.hidden){delete label.dataset.no;return}label.dataset.no=++n})};
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));button.classList.add('active');const year=button.dataset.year;document.querySelectorAll('.pub').forEach(pub=>pub.hidden=year!=='all'&&pub.dataset.year!==year);renumberPubs()}));
renumberPubs();

/* Hidden scroll-driven cell story (kept for later use; shown only if the `hidden` attribute is removed) */
const batteryStory=document.querySelector('.battery-story');
if(batteryStory){
  const steps=[...batteryStory.querySelectorAll('.story-step')];
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let ticking=false;
  const clamp=value=>Math.min(1,Math.max(0,value));
  const set=(name,value)=>batteryStory.style.setProperty(name,value);
  const render=()=>{
    ticking=false;
    let p,rise,near,stack,open,glow,module;
    if(reducedMotion.matches){
      p=1;rise=1;near=.6;stack=1;open=1;glow=1;module=.45;
    }else{
      const rect=batteryStory.getBoundingClientRect();
      const scrollable=Math.max(1,batteryStory.offsetHeight-window.innerHeight);
      p=clamp(-rect.top/scrollable);
      rise=clamp((p-.16)/.3);
      near=clamp((p-.5)/.3);
      stack=clamp((p-.44)/.2);
      open=clamp((p-.72)/.2);
      glow=clamp((p-.76)/.16);
      module=1-(.55*near);
    }
    const stage=p<.18?0:p<.46?1:p<.72?2:3;
    set('--story-progress',p.toFixed(4));
    set('--s-rise',rise.toFixed(4));
    set('--s-near',near.toFixed(4));
    set('--s-stack',stack.toFixed(4));
    set('--s-open',open.toFixed(4));
    set('--s-glow',glow.toFixed(4));
    set('--s-module',module.toFixed(4));
    steps.forEach((step,index)=>step.classList.toggle('is-active',index===stage));
  };
  const requestStoryRender=()=>{if(!ticking){requestAnimationFrame(render);ticking=true}};
  addEventListener('scroll',requestStoryRender,{passive:true});
  addEventListener('resize',requestStoryRender,{passive:true});
  reducedMotion.addEventListener?.('change',requestStoryRender);
  render();
}

/* Hero slider: 3-second autoplay, arrow navigation, battery-stack background with scroll-linked glow and zoom */
const heroSlider=document.querySelector('.hero-slider');
if(heroSlider){
  const slides=[...heroSlider.querySelectorAll('.slide')];
  const count=heroSlider.querySelector('.slider-count');
  const glowLayer=heroSlider.querySelector('.slide-lines');
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const INTERVAL=7000;
  let current=0;
  let timer=null;

  /* Build a battery-like stack: electrode bands (wide) and collector/separator gaps (thin).
     Pattern per period (units): collector 1 | anode 3 | separator 1 | cathode 3 | collector 1 | cathode 3 | separator 1 | anode 3 */
  /* Dense faceted crystal pattern (burgundy) for cathode bands.
     A jittered grid is split into triangles; each facet gets a seeded random burgundy tone. */
  /* Faceted crystal particles drawn in a fixed-pixel tile (no viewBox, so nothing stretches).
     Each particle is a hexagonal outline split into triangular facets with a jittered center. */
  /* Polycrystalline cathode texture: a jittered lattice whose shared vertices make every grain
     touch its neighbours (no gaps). Grains are small and near-uniform in tone. */
  const crystalSVG=seed=>{
    let s=(seed*9973+17)%2147483647||1;
    const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
    const W=480,H=160,cols=30,rows=10;
    const cw=W/cols,ch=H/rows;
    const P=[];
    for(let r=0;r<=rows;r++){
      P[r]=[];
      for(let c=0;c<=cols;c++){
        const edgeX=c===0||c===cols,edgeY=r===0||r===rows;
        P[r][c]=[c*cw+(edgeX?0:(rnd()-.5)*cw*.7),r*ch+(edgeY?0:(rnd()-.5)*ch*.7)];
      }
    }
    const poly=t=>t.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
    let out='';
    for(let r=0;r<rows;r++){
      for(let c=0;c<cols;c++){
        const a=P[r][c],b=P[r][c+1],d=P[r+1][c],e=P[r+1][c+1];
        const hue=332+rnd()*10,sat=46+rnd()*10,light=24+rnd()*6;
        out+=`<polygon points="${poly([a,b,e,d])}" fill="hsl(${hue.toFixed(0)},${sat.toFixed(0)}%,${light.toFixed(0)}%)" stroke="rgba(14,2,8,.8)" stroke-width=".8"/>`;
      }
    }
    const dx=(rnd()*W).toFixed(0),dy=(rnd()*H).toFixed(0);
    return `<svg class="xtal" width="100%" height="100%" aria-hidden="true"><defs><pattern id="xp${seed}" width="${W}" height="${H}" patternUnits="userSpaceOnUse" patternTransform="translate(${dx} ${dy})"><rect width="${W}" height="${H}" fill="#2a0812"/>${out}</pattern></defs><rect width="100%" height="100%" fill="url(#xp${seed})"/></svg>`;
  };
  const buildStack=layer=>{
    if(!layer)return;
    const pattern=[['c',1],['a',3],['s',1],['k',3],['c',1],['k',3],['s',1],['a',3]];
    const periods=3;
    const total=pattern.reduce((sum,[,len])=>sum+len,0)*periods;
    let y=0;
    let bandCount=0;
    const parts=[];
    for(let p=0;p<periods;p++){
      for(const [type,len] of pattern){
        const top=(y/total*100).toFixed(3)+'%';
        const height=(len/total*100).toFixed(3)+'%';
        if(type==='a'||type==='k'){
          if(type==='k'){parts.push(`<div class="band is-cathode" style="top:${top};height:${height}">${crystalSVG(++bandCount*131+p*17+7)}</div>`)}else{parts.push(`<div class="band is-anode" style="top:${top};height:${height}"></div>`)}
        }else{
          parts.push(`<div class="gap ${type==='s'?'is-separator':'is-collector'}" style="top:${top};height:${height}"></div>`);
          if(type==='s'){
            parts.push(`<div class="glow" style="top:${top}"></div>`);
            parts.push(`<div class="glow" style="top:calc(${top} + ${height})"></div>`);
          }
        }
        y+=len;
      }
    }
    layer.innerHTML=`<div class="stack-field">${parts.join('')}</div>`;
  };
  buildStack(glowLayer);

  const showSlide=index=>{
    current=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{slide.classList.toggle('is-active',i===current);slide.setAttribute('aria-hidden',String(i!==current))});
    if(count)count.textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
  };
  const stopAuto=()=>{if(timer){clearTimeout(timer);timer=null}};
  /* Every slide stays for INTERVAL (7 seconds); the first-slide 15s special case was removed with the video slide */
  const dwell=()=>INTERVAL;
  const scheduleNext=()=>{timer=setTimeout(()=>{showSlide(current+1);scheduleNext()},dwell(current))};
  const startAuto=()=>{if(reduceMotion.matches||timer)return;scheduleNext()};
  const restartAuto=()=>{stopAuto();startAuto()};

  heroSlider.querySelector('.slider-prev')?.addEventListener('click',()=>{showSlide(current-1);restartAuto()});
  heroSlider.querySelector('.slider-next')?.addEventListener('click',()=>{showSlide(current+1);restartAuto()});
  heroSlider.addEventListener('mouseenter',stopAuto);
  heroSlider.addEventListener('mouseleave',startAuto);

  let glowTicking=false;
  const updateGlow=()=>{
    glowTicking=false;
    if(!glowLayer)return;
    const t=Math.min(1,Math.max(0,scrollY/(innerHeight*.8)));
    glowLayer.style.setProperty('--glow',(.45+.55*t).toFixed(3));
    glowLayer.style.setProperty('--zoom',t.toFixed(3));
  };
  addEventListener('scroll',()=>{if(!glowTicking){requestAnimationFrame(updateGlow);glowTicking=true}},{passive:true});
  addEventListener('resize',updateGlow,{passive:true});
  showSlide(0);
  updateGlow();
  startAuto();
}

/* KR / EN toggle: Korean by default, choice remembered in this browser */
(()=>{const root=document.documentElement;const btn=document.querySelector('.lang-btn');
const set=l=>{root.dataset.lang=l;root.lang=l;try{localStorage.setItem('edi-lang',l)}catch(e){}};
set(root.dataset.lang==='en'?'en':'ko');
if(btn)btn.addEventListener('click',()=>set(root.dataset.lang==='ko'?'en':'ko'))})();
