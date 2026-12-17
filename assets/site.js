(function(){
  var hd=document.querySelector('.hd');
  // 헤더 그림자 · 맨 위로 버튼
  var top=document.getElementById('ks-top');
  function onScroll(){
    var y=window.scrollY||0;
    if(hd) hd.classList.toggle('on',y>10);
    if(top) top.classList.toggle('show',y>400);
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(top) top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  // 모바일 메뉴
  var bg=document.querySelector('.burger');
  if(bg) bg.addEventListener('click',function(){hd.classList.toggle('open');});

  // 도망다니는 CONTACT NOW (최대 2번)
  document.querySelectorAll('.badge[data-run]').forEach(function(b){
    var area=b.closest(b.getAttribute('data-run'))||b.parentNode, n=0, max=+(b.getAttribute('data-max')||2);
    b.addEventListener('mouseenter',function(){
      if(n>=max||window.matchMedia('(hover:none)').matches) return;
      n++;
      var a=area.getBoundingClientRect(), r=b.getBoundingClientRect();
      var vt=Math.max(a.top, 100), vb=Math.min(a.bottom, window.innerHeight);
      var minX=a.left+20, maxX=a.right-r.width-20, minY=vt+10, maxY=vb-r.height-10;
      if(maxY<minY){minY=a.top;maxY=a.bottom-r.height;}
      var best=null,bd=-1;
      for(var i=0;i<12;i++){
        var x=minX+Math.random()*(maxX-minX), y=minY+Math.random()*(maxY-minY);
        var d=Math.hypot(x-r.left,y-r.top);
        if(d>bd){bd=d;best=[x,y];}
      }
      var cur=(b._t||[0,0]);
      var tx=cur[0]+best[0]-r.left, ty=cur[1]+best[1]-r.top;
      b._t=[tx,ty];
      b.style.transform='translate('+tx+'px,'+ty+'px)';
    });
  });


  // 스크롤하면 살짝 올라오는 모션
  var sel='.hero h1:not(.sr),.whero h1,.whero .sd,.feed .eb,.feed .t,.feed .jfeed,.feed .yt,.label,.h-36,.reel,.intro,.big4 .it,.cta h2,.cta .btn,.ab1 h1,.ab1 .photo,.two>*,.redsec p,.cards3>div,.hist .ys>div,.abcta,.kw>.eb,.kw>h2,.kw>.lead,.kw .card,.kw .st,.kw .note,.wt,.cats,.work,.price h1,.price .lead,.price h2,.price h2+p,.pt,.price .notes,.contact h1,.contact h2,.contact .info,.contact .box,.post h1,.post .yt,.post .pics img';
  var els=document.querySelectorAll(sel);
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.05});
    var vh=window.innerHeight;
    els.forEach(function(el){
      el.classList.add('rv');
      var p=el.parentElement, sib=p?[].filter.call(p.children,function(c){return c.matches(sel);}):[], i=sib.indexOf(el);
      if(i>0&&sib.length>1) el.style.transitionDelay=Math.min(i%4,3)*0.1+'s';
      io.observe(el);
    });
  }


  // 홈 첫 화면 타이포 모션: 한글 한 바퀴 → 영어 한 바퀴 → 반복
  var kt=document.querySelector('.kt');
  if(kt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var SETS=[
      {en:false, items:[['영상','홍보영상 · 행사 스케치 · 인터뷰 · 숏폼'],['사진','행사 · 돌잔치 · 제품 · 공간 · 드론'],['디자인','현수막 · 배너 · 리플렛 · 인쇄물'],['AI','캐릭터 영상 · AI 숏폼 · AI 이미지']],
       words:['영상','사진','디자인','AI'], line:'기획부터 납품까지, <b>큰싹</b>이 직접 만듭니다.'},
      {en:true, items:[['VIDEO','Promo films · Event films · Interviews · Short-form'],['PHOTO','Events · First birthdays · Products · Spaces · Drone'],['DESIGN','Banners · Signage · Leaflets · Print'],['AI','Character films · AI short-form · AI imagery']],
       words:['VIDEO','PHOTO','DESIGN','AI'], line:'From planning to delivery, made by <b>KEUNSSAK</b>.'}
    ];
    var sc=kt.querySelector('.kt-scene'), wd=kt.querySelector('.kt-word'), sb=kt.querySelector('.kt-sub'), no=kt.querySelector('.kt-no b'), all=kt.querySelector('.kt-all'), allW=kt.querySelector('.kt-all-w'), allP=kt.querySelector('.kt-all p');
    var HOLD=2400;
    function wait(ms){return new Promise(function(r){setTimeout(r,ms);});}
    function frame(){return new Promise(function(r){requestAnimationFrame(function(){requestAnimationFrame(r);});});}
    async function scene(set,k){
      var it=set.items[k];
      wd.className='kt-word'+(set.en?' en':''); sc.className='kt-scene';
      wd.innerHTML=it[0].split('').map(function(c,j){return '<span class="ch" style="transition-delay:'+(j*(set.en?0.05:0.07))+'s">'+c+'</span>';}).join('');
      sb.textContent=it[1]; no.textContent='0'+(k+1);
      sc.style.setProperty('--hold',(HOLD/1000)+'s');
      await frame();
      wd.classList.add('in'); sc.classList.add('on');
      await wait(HOLD+500);
      wd.classList.add('out'); sc.classList.add('leave');
      await wait(650);
    }
    async function finale(set){
      allW.className='kt-all-w'+(set.en?' en':'');
      allW.innerHTML=set.words.map(function(w){return '<span>'+w+'</span>';}).join('');
      allP.innerHTML=set.line;
      sc.style.visibility='hidden';
      all.className='kt-all'; await frame(); all.classList.add('on');
      await wait(3600);
      all.classList.add('leave'); await wait(600);
      all.className='kt-all'; sc.style.visibility='';
    }
    (async function(){
      for(var n=0;;n=(n+1)%SETS.length){
        for(var k=0;k<SETS[n].items.length;k++) await scene(SETS[n],k);
        await finale(SETS[n]);
      }
    })();
  }

  // 영상 팝업
  var lb=document.querySelector('.lb');
  if(lb){
    var fr=lb.querySelector('iframe');
    document.querySelectorAll('[data-yt]').forEach(function(el){
      el.addEventListener('click',function(e){e.preventDefault();fr.src='https://www.youtube.com/embed/'+el.getAttribute('data-yt')+'?autoplay=1&rel=0';lb.classList.add('on');});
    });
    function close(){lb.classList.remove('on');fr.src='about:blank';}
    lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('x'))close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  }

  // 작업 분류
  var cats=document.querySelectorAll('.cat');
  function filt(c){
    cats.forEach(function(x){x.classList.toggle('on',x.getAttribute('data-cat')===c);});
    document.querySelectorAll('.work').forEach(function(w){w.classList.toggle('hide',!!c&&w.getAttribute('data-cat')!==c);});
  }
  cats.forEach(function(x){x.addEventListener('click',function(){filt(x.getAttribute('data-cat'));history.replaceState(null,'',x.getAttribute('data-cat')?'#'+x.getAttribute('data-cat'):'#works');});});
  document.querySelectorAll('.chip[data-cat]').forEach(function(x){x.addEventListener('click',function(){filt(x.getAttribute('data-cat'));document.getElementById('works').scrollIntoView({behavior:'smooth'});});});
  if(cats.length){var h=decodeURIComponent(location.hash.slice(1));if(h&&h!=='works'&&document.querySelector('.cat[data-cat="'+h+'"]'))filt(h);}
})();
