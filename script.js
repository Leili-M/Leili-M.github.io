(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const topics = [
    {id:'agents',name:'Agentic AI',x:230,y:135,color:'#a87939'},
    {id:'nlp',name:'NLP & LLMs',x:627,y:106,color:'#477e78'},
    {id:'data',name:'Data Science',x:755,y:265,color:'#547591'},
    {id:'vision',name:'Computer Vision',x:640,y:379,color:'#8b84a3'},
    {id:'multi',name:'Speech & Multimodal',x:255,y:365,color:'#698b66'}
  ];
  const projects = [
    {id:'art',topic:'agents',x:100,y:70,label:'Art Agents',position:'above',title:'Multimodal Art Agents'},
    {id:'symposium',topic:'agents',x:92,y:207,label:'Symposium',position:'below',title:'Symposium'},
    {id:'rag',topic:'nlp',x:795,y:60,label:'RAG Evaluation',position:'right',title:'RAG System Evaluation'},
    {id:'paper',topic:'nlp',x:785,y:158,label:'Paper Explorer',position:'right',title:'Paper Explorer'},
    {id:'digikala',topic:'data',x:905,y:221,label:'Digikala',position:'above',title:'Digikala Data Analysis',featured:true,detail:'E-commerce analysis'},
    {id:'traffic',topic:'data',x:899,y:335,label:'Traffic Analysis',position:'below',title:'Traffic Flow & Tourism Analysis'},
    {id:'xray',topic:'vision',x:778,y:445,label:'Chest X-rays',position:'below',title:'Pneumonia Detection from Chest X-rays'},
    {id:'emotion',topic:'multi',x:89,y:321,label:'Voice & Face',position:'above',title:'Voice & Face Emotion Recognition',featured:true,detail:'Audio-visual fusion'},
    {id:'whisper',topic:'multi',x:86,y:430,label:'Whisper Fine-Tuning',position:'below',title:'Fine-Tuning Whisper',featured:true,detail:'Speech recognition'},
    {id:'speecht5',topic:'multi',x:392,y:427,label:'Persian SpeechT5',position:'below',title:'Fine-Tuning SpeechT5 for Persian TTS'}
  ];
  const el = (tag, cls, content) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content !== undefined) node.textContent = content;
    return node;
  };
  const graphNodes = document.querySelector('#graph-nodes');
  const graphLines = document.querySelector('#graph-lines');
  const mobile = document.querySelector('#mobile-projects');
  if (graphNodes && graphLines && mobile) {
    const center = {x:500,y:258};
    const getTopic = id => topics.find(t => t.id === id);
    function addLine(a,b,key,shared=false,featured=false){
      const line=document.createElementNS('http://www.w3.org/2000/svg','line');
      for (const [k,v] of Object.entries({x1:a.x,y1:a.y,x2:b.x,y2:b.y})) line.setAttribute(k,v);
      line.setAttribute('class','graph-line'+(shared?' shared':'')+(featured?' featured-edge':''));
      line.dataset.edge=key;
      graphLines.append(line);
    }
    function graphLink(obj,topic){
      const a=el('a',(topic?'graph-topic':'graph-node')+(obj.featured?' featured-node':''));
      a.href=topic?'projects.html?topic='+obj.id:'projects.html#'+obj.id;
      a.style.left=obj.x/10+'%'; a.style.top=obj.y/5+'%';
      a.style.setProperty('--node-color',topic?obj.color:getTopic(obj.topic).color);
      a.dataset[topic?'topic':'project']=obj.id;
      a.setAttribute('aria-label',topic?('Browse '+obj.name+' projects'):obj.title);
      const label=el('span','node-label '+(obj.position||'above'),topic?obj.name:obj.label);
      if(obj.detail)label.append(el('small','',obj.detail));
      a.append(el('span','graph-dot'),label);
      const highlight=on=>{
        graphLines.querySelectorAll('.graph-line').forEach(line=>{
          const edges=topic?[obj.id,...projects.filter(p=>p.topic===obj.id).map(p=>p.id)]:[obj.id,obj.topic];
          line.classList.toggle('active',on&&edges.includes(line.dataset.edge));
        });
      };
      a.addEventListener('mouseenter',()=>highlight(true));
      a.addEventListener('mouseleave',()=>highlight(false));
      a.addEventListener('focus',()=>highlight(true));
      a.addEventListener('blur',()=>highlight(false));
      graphNodes.append(a);
    }
    topics.forEach(t=>addLine(center,t,t.id));
    projects.forEach(p=>addLine(getTopic(p.topic),p,p.id,false,!!p.featured));
    [['art','emotion'],['paper','digikala'],['paper','traffic'],['emotion','xray'],['whisper','rag'],['whisper','speecht5']].forEach(([a,b])=>addLine(projects.find(p=>p.id===a),projects.find(p=>p.id===b),a+'-'+b,true));
    mobile.append(el('div','mobile-graph-root','My work'));
    topics.forEach(t=>{
      graphLink(t,true);
      const branch=el('div','mobile-branch');
      branch.style.setProperty('--node-color',t.color);
      const topic=el('a','mobile-topic',t.name);topic.href='projects.html?topic='+t.id;
      branch.append(topic);
      const leaves=el('div','mobile-leaves');
      projects.filter(p=>p.topic===t.id).forEach(p=>{
        const a=el('a','mobile-node'+(p.featured?' featured-node':''),p.label);
        a.href='projects.html#'+p.id; a.setAttribute('aria-label',p.title);
        leaves.append(a);graphLink(p,false);
      });
      branch.append(leaves);mobile.append(branch);
    });
  }

  const catalog=document.querySelector('#project-catalog');
  if(catalog){
    const cards=[...catalog.querySelectorAll('.portfolio-project')];
    const filters=[...document.querySelectorAll('[data-filter]')];
    const search=document.querySelector('#project-search');
    const count=document.querySelector('#project-count');
    const empty=document.querySelector('#catalog-empty');
    const params=new URLSearchParams(location.search);
    let active=filters.some(b=>b.dataset.filter===params.get('topic'))?params.get('topic'):'all';
    function apply(updateUrl=false){
      const q=search.value.trim().toLocaleLowerCase();
      let shown=0;
      cards.forEach(card=>{
        const matches=(active==='all'||card.dataset.topic===active)&&(q===''||card.textContent.toLocaleLowerCase().includes(q));
        card.hidden=!matches;
        if(matches)shown++;
      });
      filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));
      count.textContent=shown+' '+(shown===1?'project':'projects');
      empty.hidden=shown!==0;
      if(updateUrl){
        const url=new URL(location.href);
        if(active==='all')url.searchParams.delete('topic');else url.searchParams.set('topic',active);
        url.hash='';
        history.replaceState(null,'',url);
      }
    }
    filters.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;apply(true);}));
    search.addEventListener('input',()=>apply());
    document.querySelector('#reset-filters').addEventListener('click',()=>{active='all';search.value='';apply(true);});
    const target=location.hash?document.getElementById(location.hash.slice(1)):null;
    if(target&&target.classList.contains('portfolio-project'))active='all';
    apply();
  }

  const video=document.querySelector('#journey-video');
  if(video){
    const journey=video.closest('.journey');
    video.addEventListener('ended',()=>journey.classList.add('finished'),{once:true});
    video.addEventListener('error',()=>journey.classList.add('static'),{once:true});
    if(reduced)journey.classList.add('static');
    else{video.muted=true;video.play().catch(()=>journey.classList.add('static'));}
  }
  const nav=document.querySelector('#nav-links');
  const menu=document.querySelector('.menu-toggle');
  if(nav&&menu){
    const closeMenu=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');};
    menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
  }
  document.documentElement.classList.replace('no-js','js');
  const reveal=document.querySelectorAll('.reveal');
  if(reduced||!('IntersectionObserver' in window)){reveal.forEach(node=>node.classList.add('visible'))}
  else{
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(({target,isIntersecting})=>{
        if(isIntersecting){target.classList.add('visible');observer.unobserve(target)}
      });
    },{threshold:.07});
    reveal.forEach(node=>observer.observe(node));
  }
})();
