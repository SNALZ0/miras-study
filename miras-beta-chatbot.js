(function(){
  const hasArabic=s=>/[\u0600-\u06FF]/.test(String(s||''));
  const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const enSubjects={'تشريح':'Anatomy','فيسيولوجي':'Physiology','باثولوجي':'Pathology','بايوكمستري':'Biochemistry','فارما':'Pharmacology','مايكرو':'Microbiology','كلنيكتل':'Clinical Medicine','راديولوجي':'Radiology','بدياترك':'Pediatrics','يورولوجي':'Urology','يوروسيرجري':'Urologic Surgery'};
  const displaySubject=(s,ar)=>ar?s:(enSubjects[s]||s);
  const displaySource=(s,ar)=>!ar&&hasArabic(s)?'Urinary course bank':s;
  const stop=new Set(('the a an and or is are was were be been of to in on for with from by what how why which that this it does do can may about please explain tell me define describe compare renal kidney urine urinary nephron the'.split(/\s+/)).concat(['ما','ماذا','كيف','لماذا','اي','أي','هو','هي','من','في','عن','على','الى','إلى','مع','ماهو','ماهي','اشرح','اذكر','وضح','عرف','قارن','هل','و','او','أو','هذا','هذه','الذي','التي','ما','ماهي']));
  function normalize(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim()}
  function tokens(s){return normalize(s).split(/\s+/).filter(t=>t.length>1&&!stop.has(t))}
  function records(ar){
    const out=[];
    if(typeof BANK!=='undefined') for(const q of BANK){
      const arabic={q:q.q,right:q.right,why:q.why||'',subject:q.s,source:q.src||'Question bank'};
      const en=q.en&&q.en.q&&!hasArabic(q.en.q)?{q:q.en.q,right:q.en.right||q.right,why:q.en.why||q.why||'',subject:q.s,source:q.src||'Question bank'}:(!hasArabic(q.q)?{q:q.q,right:q.right,why:q.why||'',subject:q.s,source:q.src||'Question bank'}:null);
      const view=ar?arabic:en;if(view)out.push(view);
    }
    for(const c of (window.MIRAS_URINARY_FLASHCARDS||[])) if(!ar)out.push({q:c.q,right:c.a,why:'',subject:c.s,source:'Urinary flashcards'});
    return out;
  }
  function rank(query,ar){
    const qs=tokens(query);if(!qs.length)return [];
    const full=normalize(query);
    return records(ar).map(r=>{
      const q=normalize(r.q),a=normalize(r.right),w=normalize(r.why),src=normalize(r.source),all=q+' '+a+' '+w+' '+src;
      let score=0,matched=0;
      for(const term of qs){
        let hit=false;
        if(q.split(' ').includes(term)){score+=4;hit=true}
        else if(q.includes(term)){score+=2.5;hit=true}
        if(a.split(' ').includes(term)){score+=1.5;hit=true}
        else if(a.includes(term)){score+=.8;hit=true}
        if(w.includes(term)){score+=.7;hit=true}
        if(src.includes(term)){score+=.35;hit=true}
        if(hit)matched++;
      }
      if(full.length>5&&q.includes(full))score+=7;
      const coverage=matched/qs.length;
      return {...r,score,coverage};
    }).filter(r=>r.score>0).sort((a,b)=>(b.score+b.coverage*2)-(a.score+a.coverage*2)).slice(0,4);
  }
  let uiLang=(typeof SITE_LANG!=='undefined'&&SITE_LANG==='ar')?'ar':'en';
  function copy(ar){
    return ar?{open:'اسأل مِراس',beta:'بيتا',title:'مِراس · مساعد المنهج',sub:'إجابة من بنك الأسئلة والبطاقات',placeholder:'اكتب سؤالك عن الجهاز البولي…',send:'إرسال',close:'إغلاق',welcome:'اسأل عن مفهوم من منهج الجهاز البولي. سأبحث في بنك الأسئلة والبطاقات وأعرض المصدر.',empty:'ما وجدت تطابقًا واضحًا في المواد المتاحة. جرّب مصطلحًا أدق أو ابحث باسم الموضوع.',source:'المصدر',study:'مساعد مذاكرة تجريبي · راجع المحاضرة للتفاصيل.'}:{open:'Ask Miras',beta:'BETA',title:'Miras · Course assistant',sub:'Answers from the question bank and flashcards',placeholder:'Ask about the urinary system…',send:'Send',close:'Close',welcome:'Ask about a urinary-course concept. I’ll search the question bank and flashcards and show the source.',empty:'I could not find a confident match in the available course material. Try a more specific term or topic.',source:'Source',study:'Beta study aid · review the lecture for full context.'}
  }
  function install(){
    if(document.getElementById('mirasChatLauncher'))return;
    const launcher=document.createElement('button');launcher.id='mirasChatLauncher';launcher.type='button';launcher.className='miras-chat-launcher';launcher.setAttribute('aria-expanded','false');
    const panel=document.createElement('section');panel.id='mirasChatPanel';panel.className='miras-chat-panel hidden';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','false');
    panel.innerHTML='<div class="miras-chat-head"><div><strong id="mirasChatTitle"></strong><span id="mirasChatBeta" class="miras-chat-beta"></span><p id="mirasChatSub"></p></div><button id="mirasChatClose" type="button" aria-label="Close">×</button></div><div id="mirasChatLog" class="miras-chat-log" aria-live="polite"></div><form id="mirasChatForm" class="miras-chat-form"><input id="mirasChatInput" autocomplete="off" required><button id="mirasChatSend" type="submit"></button></form><div id="mirasChatStudy" class="miras-chat-study"></div>';
    document.body.append(launcher,panel);
    const applyCopy=(ar)=>{
      const c=copy(ar);launcher.textContent=c.open+' · '+c.beta;
      panel.dir=ar?'rtl':'ltr';launcher.dir=ar?'rtl':'ltr';log.dir=ar?'rtl':'ltr';document.getElementById('mirasChatInput').dir=ar?'rtl':'ltr';
      document.getElementById('mirasChatTitle').textContent=c.title;document.getElementById('mirasChatBeta').textContent=c.beta;document.getElementById('mirasChatSub').textContent=c.sub;
      document.getElementById('mirasChatInput').placeholder=c.placeholder;document.getElementById('mirasChatSend').textContent=c.send;
      document.getElementById('mirasChatClose').setAttribute('aria-label',c.close);document.getElementById('mirasChatStudy').textContent=c.study;
    };
    const log=document.getElementById('mirasChatLog');
    const addText=(text,who)=>{
      const row=document.createElement('div');row.className='miras-chat-row '+(who==='user'?'is-user':'is-assistant');
      const bubble=document.createElement('div');bubble.className='miras-chat-bubble';bubble.textContent=text;row.appendChild(bubble);log.appendChild(row);return row;
    };
    const addResults=(results,ar)=>{
      const row=document.createElement('div');row.className='miras-chat-row is-assistant';
      const wrap=document.createElement('div');wrap.className='miras-chat-results';
      for(const r of results){
        const card=document.createElement('article');card.className='miras-chat-result';
        const q=document.createElement('strong');q.textContent=r.q;
        const answer=document.createElement('p');answer.textContent=r.right;
        card.append(q,answer);
        if(r.why){const why=document.createElement('p');why.className='miras-chat-why';why.textContent=r.why;card.appendChild(why)}
        const source=document.createElement('small');source.textContent=(ar?'المصدر: ':'Source: ')+displaySubject(r.subject,ar)+' · '+displaySource(r.source,ar);card.appendChild(source);
        wrap.appendChild(card);
      }
      row.appendChild(wrap);log.appendChild(row);
    };
    const open=()=>{
      panel.classList.remove('hidden');launcher.setAttribute('aria-expanded','true');
      if(!log.children.length){uiLang=(typeof SITE_LANG!=='undefined'&&SITE_LANG==='ar')?'ar':'en';applyCopy(uiLang==='ar');addText(copy(uiLang==='ar').welcome,'assistant')}
      document.getElementById('mirasChatInput').focus();
    };
    const close=()=>{panel.classList.add('hidden');launcher.setAttribute('aria-expanded','false');launcher.focus()};
    launcher.addEventListener('click',()=>panel.classList.contains('hidden')?open():close());
    document.getElementById('mirasChatClose').addEventListener('click',close);
    document.getElementById('mirasChatForm').addEventListener('submit',e=>{
      e.preventDefault();const input=document.getElementById('mirasChatInput'),query=input.value.trim();if(!query)return;
      uiLang=hasArabic(query)?'ar':'en';applyCopy(uiLang==='ar');addText(query,'user');input.value='';
      const hits=rank(query,uiLang==='ar').filter(r=>r.coverage>=.2||r.score>=4).slice(0,3);
      if(hits.length)addResults(hits,uiLang==='ar');else addText(copy(uiLang==='ar').empty,'assistant');
      log.scrollTop=log.scrollHeight;input.focus();
    });
    applyCopy(uiLang==='ar');
    const base=window.applyLanguage;if(typeof base==='function')window.applyLanguage=function(lang){base(lang);uiLang=lang==='ar'?'ar':'en';applyCopy(uiLang==='ar')};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();

