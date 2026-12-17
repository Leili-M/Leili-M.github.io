(() => {
  'use strict';
  const base = 'https://github.com/Leili-M/';
  const topics = [
    {id:'agents',name:'Agentic AI',x:212,y:158,color:'#a87939'},
    {id:'nlp',name:'NLP & LLMs',x:547,y:108,color:'#477e78'},
    {id:'data',name:'Data Science',x:662,y:268,color:'#547591'},
    {id:'vision',name:'Computer Vision',x:526,y:400,color:'#8b84a3'},
    {id:'multi',name:'Multimodal AI',x:227,y:393,color:'#698b66'}
  ];
  const projects = [
    {id:'art',topic:'agents',x:88,y:79,label:'Art Agents',position:'above',title:'Multimodal Art Agents',repo:'Multimodal-Art-Agents',kind:'AGENTIC AI · 2026',origin:'University of Oulu',copy:'A painter and a visual critic collaborate on a canvas, evaluating and improving the artwork through iterative feedback and tool calls.',tags:['Google ADK','Gemma','Tool calling'],metric:['2','collaborating agents','Painter & critic'],demo:'https://multimodal-art-agents.streamlit.app/'},
    {id:'symposium',topic:'agents',x:74,y:206,label:'Symposium',position:'below',title:'Symposium',repo:'symposium',kind:'MULTI-AGENT AI · IN DEVELOPMENT',origin:'University of Oulu',copy:'An experimental multi-agent pipeline for researching a topic, generating dialogue, fact-checking and synthesizing speech.',tags:['Multi-agent AI','Python','Kokoro']},
    {id:'rag',topic:'nlp',x:709,y:57,label:'RAG Evaluation',position:'right',title:'RAG System Evaluation',repo:'RAG-System-Evaluation',kind:'LLM EVALUATION · 2026',origin:'University of Oulu',copy:'A black-box audit of a literature QA system across 183 research papers, testing retrieval, faithfulness and factual accuracy.',tags:['Ragas','LLM-as-judge','Streamlit'],metric:['58','test questions','7 question types'],demo:'https://rag-system-evaluation-demo.streamlit.app/'},
    {id:'paper',topic:'nlp',x:646,y:180,label:'Paper Explorer',position:'right',title:'Paper Explorer',repo:'FDS_Project_Fall2024',kind:'INFORMATION RETRIEVAL · 2024',origin:'Sharif University of Technology',copy:'Explore research literature through citation networks, PageRank, semantic search with Sentence-BERT and retrieval-augmented generation.',tags:['Graph analysis','Sentence-BERT','RAG']},
    {id:'digikala',topic:'data',x:795,y:229,label:'Digikala',position:'above',title:'Digikala Data Analysis',repo:'DigikalaProject',kind:'DATA ANALYSIS',origin:'Data journalism case study',copy:'Exploratory analysis of large-scale e-commerce data, including reviews, prices and transactions, to uncover consumer behavior and market patterns.',metric:['1M+','reviews','Large-scale e-commerce analysis'],tags:['Python','pandas','Data storytelling'],demo:'https://leili-m.github.io/DigikalaProject/'},
    {id:'traffic',topic:'data',x:782,y:343,label:'Traffic Analysis',position:'below',title:'Traffic Counter Analysis',repo:'Traffic-Counter-Project',kind:'DATA SCIENCE',origin:'Sharif University of Technology',copy:'Explore multi-year traffic flow data with clustering, graph analysis and interactive visualizations of road networks.',tags:['Graph analysis','Clustering','Streamlit'],demo:'https://traffic-counter-project-l9fnpsk492wma8dkaic6vr.streamlit.app/'},
    {id:'xray',topic:'vision',x:587,y:481,label:'Chest X-rays',position:'below',title:'Pneumonia Detection from Chest X-rays',repo:'Pneumonia_Detection_from_Chest-Xrays',kind:'COMPUTER VISION · COURSE PROJECT',origin:'Sharif University of Technology',copy:'An image classification experiment using transfer learning with VGG16 to detect pneumonia patterns in chest X-rays. Not a clinical diagnostic tool.',metric:['77.4%','test accuracy','Reported coursework result'],tags:['VGG16','Transfer learning','Image classification']},
    {id:'emotion',topic:'multi',x:90,y:352,label:'Emotion Fusion',position:'above',title:'Multimodal Emotion Disagreement',repo:'Multimodal-Emotion-Disagreement',kind:'MULTIMODAL LEARNING · 2026',origin:'University of Oulu · Team project',copy:'Investigating how visual and audio signals agree or disagree during emotion recognition, using ResNet18 and multimodal stacking on CREMA-D.',metric:['81.8%','stacking accuracy','Speaker-independent test set'],tags:['CREMA-D','ResNet18','Multimodal fusion'],demo:'https://leili-m.github.io/Multimodal-Emotion-Disagreement/'},
    {id:'whisper',topic:'multi',x:151,y:485,label:'Whisper ASR',position:'below',title:'Fine-Tuning Whisper for Non-Native Speech',repo:'Fine-Tuning-Whisper-Non-Native-Speech',kind:'SPEECH RECOGNITION · 2025',origin:'Sharif University of Technology',copy:'Fine-tuning Whisper-tiny.en for non-native English speech and examining the change in word error rate.',metric:['21.7%','word error rate','Down from 65.4% (reported)'],tags:['Whisper','Hugging Face','ASR'],demo:'https://leili-m.github.io/Fine-Tuning-Whisper-Non-Native-Speech/'}
  ];
  const graphNodes = document.querySelector('#graph-nodes');
  const graphLines = document.querySelector('#graph-lines');
  const mobile = document.querySelector('#mobile-projects');
  const card = document.querySelector('#project-card');
  const center = {x:407,y:271};
  const getTopic = id => topics.find(t => t.id === id);
  const el = (tag, cls, content) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content !== undefined) node.textContent = content;
    return node;
  };
  function addLine(a,b,key,shared=false){
    const line=document.createElementNS('http://www.w3.org/2000/svg','line');
    for (const [k,v] of Object.entries({x1:a.x,y1:a.y,x2:b.x,y2:b.y})) line.setAttribute(k,v);
    line.setAttribute('class','graph-line'+(shared?' shared':''));
    line.dataset.edge=key;
    graphLines.append(line);
  }
  function graphButton(obj,topic){
    const button=el('button',topic?'graph-topic':'graph-node');
    button.type='button';
    button.style.left=obj.x/9+'%';
    button.style.top=obj.y/5.6+'%';
    button.style.setProperty('--node-color',topic?obj.color:getTopic(obj.topic).color);
    button.dataset[topic?'topic':'project']=obj.id;
    button.setAttribute('aria-label',topic?('Select '+obj.name+' projects'):obj.title);
    if (!topic) button.setAttribute('aria-pressed','false');
    button.append(el('span','graph-dot'),el('span','node-label '+(obj.position||'above'),topic?obj.name:obj.label));
    button.addEventListener('click',()=>selectProject(topic?projects.find(p=>p.topic===obj.id).id:obj.id));
    graphNodes.append(button);
  }
  const link=(url,cls,label)=>{
    const a=el('a',cls,label);
    a.href=url; a.target='_blank'; a.rel='noopener';
    return a;
  };
  function selectProject(id, fromMobile=false){
    const p=projects.find(item=>item.id===id);
    if (!p) return;
    document.querySelectorAll('[data-project]').forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.project===id)));
    graphNodes.querySelectorAll('[data-topic]').forEach(node=>node.classList.toggle('active',node.dataset.topic===p.topic));
    graphLines.querySelectorAll('.graph-line').forEach(line=>line.classList.toggle('active',line.dataset.edge===p.topic||line.dataset.edge===id));
    const top=el('div','project-heading');
    top.append(el('p','eyebrow',p.kind),el('h3','',p.title),el('p','project-origin',p.origin));
    const elements=[top,el('p','card-copy',p.copy)];
    if(p.metric){
      const metric=el('div','metric');
      const detail=el('div');
      detail.append(el('b','',p.metric[1]),el('small','',p.metric[2]));
      metric.append(el('strong','',p.metric[0]),detail);elements.push(metric);
    }
    const tags=el('div','tags');
    p.tags.forEach(tag=>tags.append(el('span','',tag)));
    const links=el('div','project-links');
    const textLinks=el('div','text-links');
    textLinks.append(link(base+p.repo,'','GitHub →'));
    if(p.demo)textLinks.append(link(p.demo,'',p.demo.includes('streamlit')?'Live demo →':'Project page →'));
    links.append(link(base+p.repo,'button button-dark','View case study'),textLinks);
    card.replaceChildren(...elements,tags,links);
    if(fromMobile) card.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'});
  }
  topics.forEach(t=>addLine(center,t,t.id));
  projects.forEach(p=>addLine(getTopic(p.topic),p,p.id));
  [['art','emotion'],['paper','digikala'],['paper','traffic'],['emotion','xray'],['whisper','rag']].forEach(([a,b])=>addLine(projects.find(p=>p.id===a),projects.find(p=>p.id===b),a+'-'+b,true));
  topics.forEach(t=>{
    graphButton(t,true);
    mobile.append(el('h4','',t.name));
    projects.filter(p=>p.topic===t.id).forEach(p=>{
      const b=el('button','',p.title);b.type='button';b.dataset.project=p.id;b.setAttribute('aria-pressed','false');
      b.addEventListener('click',()=>selectProject(p.id,true));mobile.append(b);
      graphButton(p,false);
    });
  });
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  selectProject('rag');
  const video=document.querySelector('#journey-video');
  const journey=video.closest('.journey');
  video.addEventListener('ended',()=>journey.classList.add('finished'),{once:true});
  video.addEventListener('error',()=>journey.classList.add('static'),{once:true});
  if(reduced)journey.classList.add('static');
  else {video.muted=true;video.play().catch(()=>journey.classList.add('static'));}
  const nav=document.querySelector('#nav-links');
  const menu=document.querySelector('.menu-toggle');
  const closeMenu=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');};
  menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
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
