const audio = document.getElementById('birthday-audio');
const btn = document.getElementById('playBtn');

function togglePlay(){
  if (!audio) return;
  if (audio.paused){
    audio.play().catch(()=>{});
    btn.textContent = 'Pause Song';
    triggerConfetti();
  } else {
    audio.pause();
    btn.textContent = 'Play Song';
  }
}

btn.addEventListener('click', togglePlay);

// small confetti effect (JS generates DOM nodes briefly)
function triggerConfetti(){
  const burst = document.createElement('div');
  burst.className = 'confetti-burst';
  const colors = ['#FFD700','#FF6A88','#6A5AFF','#00E5FF','#66FF66'];
  for (let i=0;i<18;i++){
    const el = document.createElement('div');
    el.className = 'confetti';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    el.style.left = (20+Math.random()*60) + '%';
    el.style.top = (30+Math.random()*40) + '%';
    el.style.transform = `translateY(0) rotate(${Math.random()*360}deg)`;
    el.style.transition = `transform 900ms cubic-bezier(.2,.8,.2,1), opacity 900ms`;
    burst.appendChild(el);
    // animate
    requestAnimationFrame(()=>{
      el.style.transform = `translateY(-120px) translateX(${(Math.random()-0.5)*200}px) rotate(${Math.random()*540}deg)`;
      el.style.opacity = '0';
    });
  }
  document.querySelector('.stage').appendChild(burst);
  setTimeout(()=>burst.remove(),1100);
}

// If user presses space while focused on page, toggle play/pause
window.addEventListener('keydown', e => {
  if (e.code === 'Space'){
    e.preventDefault();
    togglePlay();
  }
});

// Lyrics toggle: show/hide poem
document.addEventListener('DOMContentLoaded', () => {
  const lt = document.getElementById('lyricsToggle');
  const lyrics = document.getElementById('lyrics');
  if (!lt || !lyrics) return;
  lt.addEventListener('click', () => {
    const isOpen = lt.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      lt.setAttribute('aria-expanded', 'false');
      lt.textContent = 'Read Poem';
      lyrics.classList.remove('open');
      lyrics.setAttribute('hidden', '');
      lyrics.setAttribute('aria-hidden', 'true');
    } else {
      lt.setAttribute('aria-expanded', 'true');
      lt.textContent = 'Hide Poem';
      lyrics.classList.add('open');
      lyrics.removeAttribute('hidden');
      lyrics.setAttribute('aria-hidden', 'false');
      setTimeout(()=> lyrics.scrollIntoView({behavior:'smooth', block:'center'}),120);
    }
  });
  // back to home button inside lyrics
  const back = document.getElementById('backHome');
  if (back){
    back.addEventListener('click', () => {
      // hide the lyrics if open
      if (lt.getAttribute('aria-expanded') === 'true'){
        lt.setAttribute('aria-expanded', 'false');
        lt.textContent = 'Read Poem';
        lyrics.classList.remove('open');
        lyrics.setAttribute('hidden', '');
        lyrics.setAttribute('aria-hidden', 'true');
      }
      // scroll to main card
      const card = document.querySelector('.card');
      if (card) card.scrollIntoView({behavior:'smooth', block:'center'});
      // move focus to play button for convenience
      const play = document.getElementById('playBtn');
      if (play) play.focus();
    });
  }
});
