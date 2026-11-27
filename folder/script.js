// Floating petals (change 16 to have more or fewer)
(function(){
  var box=document.getElementById('petals');
  for(var i=0;i<16;i++){
    var p=document.createElement('span');p.className='petal';
    p.style.left=Math.random()*100+'%';
    p.style.setProperty('--dx',(Math.random()*160-80)+'px');
    p.style.animationDuration=(14+Math.random()*14)+'s';
    p.style.animationDelay=(-Math.random()*26)+'s';
    var s=.6+Math.random()*.8;p.style.width=14*s+'px';p.style.height=18*s+'px';
    box.appendChild(p);
  }
})();

// Open the letter
(function(){
  var paper=document.getElementById('letter-paper'),seal=document.getElementById('seal');
  seal.addEventListener('click',function(){paper.classList.add('open');});
})();

// Fade in on scroll
(function(){
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.15});
  els.forEach(function(e){io.observe(e)});
})();

// Music (never autoplays)
(function(){
  var btn=document.getElementById('music-btn'),a=document.getElementById('song'),msg=document.getElementById('music-msg');
  function say(t){msg.textContent=t;msg.classList.add('show');setTimeout(function(){msg.classList.remove('show')},2600);}
  btn.addEventListener('click',function(){
    if(a.paused){
      a.play().then(function(){btn.classList.add('playing');}).catch(function(){say('Add assets/music/song.mp3 to play music');});
    }else{a.pause();btn.classList.remove('playing');}
  });
})();
