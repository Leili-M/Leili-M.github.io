(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const topics = [
    {id:'agents',name:'Agentic AI',x:230,y:135,color:'#a87939'},
    {id:'nlp',name:'NLP & LLMs',x:627,y:106,color:'#477e78'},
    {id:'data',name:'Data Science',x:755,y:265,color:'#547591'},
    {id:'vision',name:'Computer Vision',x:646,y:372,color:'#8b84a3'},
    {id:'multi',name:'Speech & Multimodal',x:276,y:360,color:'#698b66'}
  ];
  const projects = [
    {id:'art',topic:'agents',x:100,y:70,label:'Art Agents',position:'above',title:'Multimodal Art Agents'},
    {id:'symposium',topic:'agents',x:110,y:190,label:'Symposium',position:'above',title:'Symposium'},
    {id:'rag',topic:'nlp',x:810,y:57,label:'RAG Evaluation',position:'above',title:'RAG System Evaluation'},
    {id:'paper',topic:'nlp',x:791,y:135,label:'Paper Explorer',position:'above',title:'Paper Explorer'},
    {id:'digikala',topic:'data',x:875,y:214,label:'Digikala',position:'above',title:'Digikala Data Analysis',featured:true,detail:'E-commerce analysis'},
    {id:'traffic',topic:'data',x:878,y:343,label:'Traffic Analysis',position:'below',title:'Traffic Flow & Tourism Analysis'},
    {id:'xray',topic:'vision',x:778,y:445,label:'Chest X-rays',position:'below',title:'Pneumonia Detection from Chest X-rays'},
    {id:'emotion',topic:'multi',x:125,y:304,label:'Voice & Face',position:'above',title:'Voice & Face Emotion Recognition',featured:true,detail:'Audio-visual fusion'},
    {id:'whisper',topic:'multi',x:144,y:438,label:'Whisper Fine-Tuning',position:'below',title:'Fine-Tuning Whisper',featured:true,detail:'Speech recognition'},
    {id:'speecht5',topic:'multi',x:390,y:455,label:'Persian SpeechT5',position:'below',title:'Fine-Tuning SpeechT5 for Persian TTS'}
  ];
  const detailData = {"emotion":{"title":"When Voice and Face Disagree","kicker":"Featured · Multimodal AI","origin":"University of Oulu · Team research project","description":"Investigating modality conflict in audio-visual emotion recognition. Compared speech and face models, analyzed disagreement, and used stacking to improve recognition across unseen speakers.","metric":["81.8%","Stacking accuracy · unseen speakers"],"tags":["ResNet18","CREMA-D","Multimodal fusion"],"github":"https://github.com/Leili-M/Multimodal-Emotion-Disagreement"},"whisper":{"title":"Fine-Tuning Whisper","kicker":"Featured · Speech recognition","origin":"Sharif University of Technology","description":"Adapted Whisper-tiny.en for non-native and child speech. Built a reproducible preprocessing, training and evaluation pipeline and inspected recognition errors before and after fine-tuning.","metric":["65.4% → 21.7%","Word error rate before and after fine-tuning"],"tags":["Whisper","Hugging Face","ASR"],"github":"https://github.com/Leili-M/Fine-Tuning-Whisper-Non-Native-Speech"},"digikala":{"title":"Digikala Product Insights","kicker":"Featured · Data science","origin":"Applied data analysis · E-commerce","description":"Analyzed large-scale retail data to identify opportunities in beauty and skincare products, combining sentiment analysis, demand estimation and pricing correlations.","metric":["1M+","Reviews, prices and transactions"],"tags":["Python","pandas","Statistical analysis"],"github":"https://github.com/Leili-M/DigikalaProject"},"speecht5":{"title":"Fine-Tuning SpeechT5 for Persian TTS","kicker":"Speech synthesis","origin":"Sharif University of Technology","description":"Adapted a pretrained English text-to-speech model to Persian, extending the tokenizer and handling text normalization, speaker embeddings and waveform generation for a low-resource language.","metric":["32","speakers in the Persian dataset"],"tags":["SpeechT5","HiFi-GAN","SpeechBrain"],"github":"https://github.com/Leili-M/Fine-tuning-SpeechT5-for-Persian-TTS"},"rag":{"title":"RAG System Evaluation","kicker":"LLM Evaluation","origin":"University of Oulu","description":"A black-box audit of a literature QA system across 183 research papers, evaluating retrieval, faithfulness and factual accuracy with a benchmark of seven question types.","metric":["58","evaluation questions"],"tags":["Ragas","LLM-as-judge","Streamlit"],"github":"https://github.com/Leili-M/RAG-System-Evaluation"},"art":{"title":"Multimodal Art Agents","kicker":"Agentic AI","origin":"University of Oulu","description":"A painter and a visual critic collaborate on a shared canvas, iteratively evaluating and improving artwork through feedback and tool calls.","metric":["2","collaborating agents"],"tags":["Google ADK","Gemma","Tool calling"],"github":"https://github.com/Leili-M/Multimodal-Art-Agents"},"paper":{"title":"Paper Explorer","kicker":"Information retrieval","origin":"Sharif University of Technology","description":"Exploring research literature through citation networks, PageRank, semantic search with Sentence-BERT and retrieval-augmented generation.","metric":null,"tags":["Graph analysis","Sentence-BERT","RAG"],"github":"https://github.com/Leili-M/FDS_Project_Fall2024"},"traffic":{"title":"Traffic Flow & Tourism Analysis","kicker":"Data science","origin":"Sharif University of Technology","description":"Modeled multi-year traffic flow to study seasonal travel and tourism hubs, using graph-based movement models, clustering and interactive visualization.","metric":null,"tags":["Graph analysis","Clustering","Streamlit"],"github":"https://github.com/Leili-M/Traffic-Counter-Project"},"xray":{"title":"Pneumonia Detection from Chest X-rays","kicker":"Computer vision","origin":"Sharif University of Technology · Course project","description":"An image classification experiment using transfer learning with VGG16 to detect pneumonia patterns in chest X-rays. Not a clinical diagnostic tool.","metric":["77.4%","reported test accuracy"],"tags":["VGG16","Transfer learning","Classification"],"github":"https://github.com/Leili-M/Pneumonia_Detection_from_Chest-Xrays"},"symposium":{"title":"Symposium","kicker":"Agentic AI","origin":"University of Oulu","description":"An experimental multi-agent pipeline for researching a topic, generating dialogue, fact-checking and synthesizing speech.","metric":null,"tags":["Multi-agent AI","Python","Kokoro"],"github":"https://github.com/Leili-M/symposium"}};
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
      const a=el('button',(topic?'graph-topic':'graph-node')+(obj.featured?' featured-node':''));
      a.type='button'; a.setAttribute('aria-pressed','false');
      a.addEventListener('click',()=>selectProject(topic?projects.find(p=>p.topic===obj.id).id:obj.id,true));
      a.style.left=obj.x/10+'%'; a.style.top=obj.y/5+'%';
      a.style.setProperty('--node-color',topic?obj.color:getTopic(obj.topic).color);
      a.dataset[topic?'topic':'project']=obj.id;
      a.setAttribute('aria-label',topic?('Browse '+obj.name+' projects'):obj.title);
      const label=el('span','node-label '+(obj.position||'above'),topic?obj.name:obj.label);
      // The detail card provides subtitles; keep graph labels concise.
      a.append(el('span','graph-dot'),label);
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
      const topic=el('button','mobile-topic',t.name);topic.type='button';topic.addEventListener('click',()=>selectProject(projects.find(p=>p.topic===t.id).id,true));
      branch.append(topic);
      const leaves=el('div','mobile-leaves');
      projects.filter(p=>p.topic===t.id).forEach(p=>{
        const a=el('button','mobile-node'+(p.featured?' featured-node':''),p.label);
        a.type='button';a.dataset.project=p.id;a.setAttribute('aria-label',p.title);a.addEventListener('click',()=>selectProject(p.id,true));
        leaves.append(a);graphLink(p,false);
      });
      branch.append(leaves);mobile.append(branch);
    });
    const order=['emotion','whisper','digikala',...projects.filter(p=>!p.featured).map(p=>p.id)];
    const get=id=>document.getElementById(id);
    const card=get('graph-detail'), toggle=get('preview-toggle'), mode=get('detail-mode');
    let active='emotion', paused=reduced, locked=false, inView=false, timer=null;
    const schedule=()=>{
      clearTimeout(timer);
      if(!paused&&!locked&&inView&&!document.hidden) timer=setTimeout(()=>selectProject(order[(order.indexOf(active)+1)%order.length]),7200);
    };
    function selectProject(id,manual=false){
      const p=projects.find(p=>p.id===id), d=detailData[id];
      if(!p||!d||!card)return;
      active=id;
      if(manual){locked=true;paused=true;}
      document.querySelectorAll('[data-project]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.project===id)));
      graphNodes.querySelectorAll('[data-topic]').forEach(n=>{n.classList.toggle('active',n.dataset.topic===p.topic);n.setAttribute('aria-pressed',String(n.dataset.topic===p.topic));});
      graphLines.querySelectorAll('.graph-line').forEach(n=>n.classList.toggle('active',[id,p.topic].includes(n.dataset.edge)));
      get('detail-kicker').textContent=d.kicker;get('detail-title').textContent=d.title;get('detail-origin').textContent=d.origin;get('detail-description').textContent=d.description;
      const metric=get('detail-metric');metric.hidden=!d.metric;metric.replaceChildren();
      if(d.metric)metric.append(el('strong','',d.metric[0]),el('span','',d.metric[1]));
      get('detail-tags').replaceChildren(...d.tags.map(t=>el('span','',t)));
      get('detail-count').textContent=(order.indexOf(id)+1)+' / '+order.length;
      get('detail-link').href='projects.html?v=4#'+id;get('detail-github').href=d.github;
      mode.textContent=locked?'Selected project':paused?'Preview paused':'Auto preview';
      toggle.textContent=paused?'Resume':'Pause';toggle.setAttribute('aria-pressed',String(paused));
      toggle.setAttribute('aria-label',paused?'Resume automatic project preview':'Pause automatic project preview');
      if(!reduced){card.classList.remove('card-change');void card.offsetWidth;card.classList.add('card-change');}
      if(manual&&window.matchMedia('(max-width:760px)').matches)card.scrollIntoView({behavior:reduced?'instant':'smooth',block:'nearest'});
      schedule();
    }
    toggle.addEventListener('click',()=>{paused=!paused;locked=false;selectProject(active);});
    if('IntersectionObserver' in window){new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;schedule();},{threshold:.2}).observe(card);}
    else inView=true;
    document.addEventListener('visibilitychange',schedule);
    card.addEventListener('mouseenter',()=>clearTimeout(timer));card.addEventListener('mouseleave',schedule);
    card.addEventListener('focusin',()=>clearTimeout(timer));card.addEventListener('focusout',schedule);
    selectProject(active);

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
  document.querySelectorAll('.editorial-image').forEach(img=>{
    const unavailable=()=>{img.hidden=true;img.closest('.article-cover')?.classList.add('cover-unavailable');};
    img.addEventListener('error',unavailable,{once:true});
    if(img.complete&&!img.naturalWidth)unavailable();
  });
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
