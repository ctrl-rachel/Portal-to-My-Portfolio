// Always start from top
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.scrollTo(0, 0);
  
  // ---------- Loader ----------
  (function(){
    const loader = document.getElementById('loader');
    const pctEl = document.getElementById('lpct');
    const bar = document.getElementById('lbar');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced){
      loader.classList.add('hide');
    } else {
      document.body.classList.add('lock');
      let p = 0;
      const iv = setInterval(() => {
        p += Math.floor(Math.random()*12)+6;
        if(p >= 100){ p = 100; clearInterval(iv); }
        pctEl.textContent = p + '%';
        bar.style.setProperty('--p', p + '%');
        if(p === 100){
          setTimeout(() => {
            loader.classList.add('hide');
            document.body.classList.remove('lock');
          }, 250);
        }
      }, 90);
    }
  })();
function openProject(){

    document
        .getElementById("erpModal")
        .classList
        .add("show");

    document.body.classList.add("lock");

}

function closeProject(){

    document
        .getElementById("erpModal")
        .classList
        .remove("show");

    document.body.classList.remove("lock");

}
  // ---------- Invert site ----------
  document.getElementById('invertBtn').addEventListener('click', () => {
    document.documentElement.classList.toggle('inverted');
  });

  // ---------- Floating keyword cloud ----------
  const words = ["Python","JavaScript","SAPUI5","Flask","MySQL","React","Tailwind","OData","CDS Views","REST API","Git","SQL"];
  const cloud = document.getElementById('cloud');
  const positions = [
    {top:'12%', left:'6%'}, {top:'22%', left:'80%'}, {top:'55%', left:'10%'},
    {top:'62%', left:'78%'}, {top:'40%', left:'2%'}, {top:'8%', left:'55%'},
    {top:'70%', left:'45%'}, {top:'48%', left:'88%'}, {top:'30%', left:'35%'},
    {top:'58%', left:'60%'}, {top:'15%', left:'30%'}, {top:'75%', left:'20%'}
  ];
  words.forEach((w, i) => {
    const el = document.createElement('span');
    el.className = 'chip';
    el.textContent = w;
    const pos = positions[i % positions.length];
    el.style.top = pos.top; el.style.left = pos.left;
    el.style.setProperty('--r', (Math.random() * 6 - 3) + 'deg');
    el.style.animationDelay = (i * 0.4) + 's';
    cloud.appendChild(el);
  });

  // ---------- Typing effect ----------
  const typedEl = document.getElementById('typed');
  const phrases = [ "building enterprise software.",
  "developing full-stack applications.",
  "designing ERP solutions.",
  "creating scalable web experiences.","developing AI-powered applications."];
  let pIndex = 0, cIndex = 0, deleting = false;
  function typeLoop(){
    const current = phrases[pIndex];
    if(!deleting){
      cIndex++; typedEl.textContent = current.slice(0, cIndex);
      if(cIndex === current.length){ deleting = true; setTimeout(typeLoop, 1400); return; }
    } else {
      cIndex--; typedEl.textContent = current.slice(0, cIndex);
      if(cIndex === 0){ deleting = false; pIndex = (pIndex + 1) % phrases.length; }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  }
  typeLoop();

  // ---------- Language cycle ----------
  const langCycleEl = document.getElementById('langCycle');
  const langs = ["Python", "JavaScript", "SQL", "SAPUI5", "Flask"];
  let li = 0;
  setInterval(() => {
    li = (li + 1) % langs.length;
    langCycleEl.style.opacity = 0;
    setTimeout(() => { langCycleEl.textContent = langs[li]; langCycleEl.style.opacity = 1; }, 250);
  }, 2200);

  // ---------- FAQ accordion ----------
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });

  // ---------- Brief modal ----------
  const briefOverlay = document.getElementById('briefOverlay');
  const briefStep1 = document.getElementById('briefStep1');
  const briefStep2 = document.getElementById('briefStep2');
  let briefChoice = null;

  function openBrief(){
    briefOverlay.classList.add('show');
    briefStep1.classList.add('active'); briefStep2.classList.remove('active');
  }
  const briefBtn = document.getElementById("briefBtn");
const briefBtn2 = document.getElementById("briefBtn2");

if (briefBtn) {
    briefBtn.addEventListener("click", openBrief);
}

if (briefBtn2) {
    briefBtn2.addEventListener("click", openBrief);
}

  document.querySelectorAll('#briefChoices button').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('#briefChoices button').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
      briefChoice = b.dataset.val;
    });
  });
  document.getElementById('briefNext').addEventListener('click', () => {
    if(!briefChoice) briefChoice = "getting in touch";
    briefStep1.classList.remove('active'); briefStep2.classList.add('active');
  });
  document.getElementById('briefSend').addEventListener('click', (e) => {
    const rect = e.target.getBoundingClientRect();
    launchConfetti(rect.left + rect.width/2, rect.top + rect.height/2, 40);
    const email = document.getElementById('briefEmail').value || 'your.email@example.com';
    const subject = encodeURIComponent("Hi Rachel — " + briefChoice);
    const body = encodeURIComponent("Hi Rachel,\n\nI'm reaching out about " + briefChoice + ".\n\nMy email: " + email + "\n\n");
    setTimeout(() => {
      window.location.href = "mailto:rachelagrawal6@gmail.com?subject=" + subject + "&body=" + body;
      briefOverlay.classList.remove('show');
    }, 300);
  });

  // ---------- Close modals ----------
  document.querySelectorAll('.modal-overlay').forEach(ov => {
    ov.addEventListener('click', (e) => { if(e.target === ov) closeModal(ov); });
    ov.querySelector('[data-close]').addEventListener('click', () => closeModal(ov));
  });
  function closeModal(ov){
    ov.classList.remove('show');
    if(ov.id === 'gameOverlay') stopGame();
  }

  // ---------- Mini game: Catch the Stack ----------
  const gameOverlay = document.getElementById('gameOverlay');
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('gameScore');
  const gameWords = ["Python","React","SAP","Flask","SQL","Git"];
  let tags = [], score = 0, rafId = null, spawnTimer = null;

  document.getElementById('gameBtn').addEventListener('click', () => {
    gameOverlay.classList.add('show');
    startGame();
  });

  function spawnTag(){
    tags.push({
      text: gameWords[Math.floor(Math.random()*gameWords.length)],
      x: 30 + Math.random() * (canvas.width - 90),
      y: -20,
      speed: 1 + Math.random() * 1.2,
      w: 70, h: 26
    });
  }

  function startGame(){
    tags = []; score = 0; scoreEl.textContent = '0';
    spawnTimer = setInterval(spawnTag, 1100);
    loopGame();
  }
  function stopGame(){
    cancelAnimationFrame(rafId);
    clearInterval(spawnTimer);
    tags = [];
  }
  function loopGame(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle = '#2A2A2A';
    ctx.beginPath(); ctx.moveTo(0, canvas.height-30); ctx.lineTo(canvas.width, canvas.height-30); ctx.stroke();

    tags.forEach((t, i) => {
      t.y += t.speed;
      ctx.fillStyle = '#0D0D0D';
      ctx.strokeStyle = '#00FF99';
      ctx.lineWidth = 1;
      roundRect(ctx, t.x, t.y, t.w, t.h, 13);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(t.text, t.x + t.w/2, t.y + t.h/2 + 4);
    });
    tags = tags.filter(t => t.y < canvas.height + 10);
    rafId = requestAnimationFrame(loopGame);
  }
  function roundRect(ctx,x,y,w,h,r){
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.arcTo(x+w,y,x+w,y+h,r);
    ctx.arcTo(x+w,y+h,x,y+h,r);
    ctx.arcTo(x,y+h,x,y,r);
    ctx.arcTo(x,y,x+w,y,r);
    ctx.closePath();
  }
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);
    for(let i = tags.length - 1; i >= 0; i--){
      const t = tags[i];
      if(mx >= t.x && mx <= t.x + t.w && my >= t.y && my <= t.y + t.h){
        tags.splice(i,1);
        score++; scoreEl.textContent = score;
        if(score % 5 === 0){
          launchConfetti(rect.left + mx * (rect.width/canvas.width), rect.top + my * (rect.height/canvas.height), 20);
        }
        break;
      }
    }
  });

  // ---------- 3D Playground (bruno-simon.com inspired mini drive-around) ----------
  (function(){
    if(typeof THREE === 'undefined') return;
    const canvas3d = document.getElementById('threeCanvas');
    const frame = canvas3d.parentElement;
    const collectCountEl = document.getElementById('collectCount');

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.Fog(0x000000, 12, 30);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas3d, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    function resize3d(){
      const w = frame.clientWidth, h = 420;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize3d();
    window.addEventListener('resize', resize3d);

    // lights
    scene.add(new THREE.AmbientLight(0x8F8F8F, 0.8));
    const dirLight = new THREE.DirectionalLight(0x00FF99, 1.3);
    dirLight.position.set(5, 8, 4);
    scene.add(dirLight);

    // ground
    const groundSize = 16;
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(groundSize, groundSize),
      new THREE.MeshStandardMaterial({ color: 0x0D0D0D, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);
    const grid = new THREE.GridHelper(groundSize, 16, 0x00FF99, 0x2A2A2A);
    scene.add(grid);

    // car
    const car = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.35, 1.6),
      new THREE.MeshStandardMaterial({ color: 0x00FF99 })
    );
    body.position.y = 0.35;
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.3, 0.8),
      new THREE.MeshStandardMaterial({ color: 0xF3EFFA })
    );
    cabin.position.set(0, 0.62, -0.1);
    car.add(body, cabin);
    car.position.set(0, 0, 0);
    scene.add(car);

    // collectible labels
    function makeLabel(text){
      const c = document.createElement('canvas');
      c.width = 256; c.height = 96;
      const cx = c.getContext('2d');
      cx.fillStyle = 'rgba(13,13,13,0.95)';
      roundRectCanvas(cx, 4, 4, 248, 88, 20);
      cx.fill();
      cx.strokeStyle = '#00FF99';
      cx.lineWidth = 3;
      roundRectCanvas(cx, 4, 4, 248, 88, 20);
      cx.stroke();
      cx.fillStyle = '#FFFFFF';
      cx.font = 'bold 40px monospace';
      cx.textAlign = 'center';
      cx.textBaseline = 'middle';
      cx.fillText(text, 128, 50);
      const tex = new THREE.CanvasTexture(c);
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(1.6, 0.6, 1);
      return sprite;
    }
    function roundRectCanvas(ctx,x,y,w,h,r){
      ctx.beginPath();
      ctx.moveTo(x+r,y);
      ctx.arcTo(x+w,y,x+w,y+h,r);
      ctx.arcTo(x+w,y+h,x,y+h,r);
      ctx.arcTo(x,y+h,x,y,r);
      ctx.arcTo(x,y,x+w,y,r);
      ctx.closePath();
    }

    const stackWords = ["Python","React","SAP","Flask","SQL","Git"];
    const spots = [
      {x:4,z:4},{x:-4,z:3},{x:5,z:-4},{x:-5,z:-3},{x:0,z:6},{x:0,z:-6}
    ];
    const collectibles = [];
    stackWords.forEach((w, i) => {
      const sprite = makeLabel(w);
      sprite.position.set(spots[i].x, 0.9, spots[i].z);
      sprite.userData.baseY = 0.9;
      sprite.userData.phase = Math.random() * Math.PI * 2;
      scene.add(sprite);
      collectibles.push(sprite);
    });

    let collected = 0;

    // controls
    const keys = {};
    window.addEventListener('keydown', (e) => { keys[e.key.toLowerCase()] = true; });
    window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

    document.querySelectorAll('#touchControls button').forEach(btn => {
      const k = btn.dataset.key.toLowerCase();
      const setK = (v) => (e) => { e.preventDefault(); keys[k] = v; };
      btn.addEventListener('touchstart', setK(true), {passive:false});
      btn.addEventListener('touchend', setK(false));
      btn.addEventListener('mousedown', setK(true));
      btn.addEventListener('mouseup', setK(false));
      btn.addEventListener('mouseleave', setK(false));
    });

    let heading = 0;
    const bound = groundSize / 2 - 0.6;

    let running = true;
    document.addEventListener('visibilitychange', () => { running = !document.hidden; });

    function animate3d(){
      requestAnimationFrame(animate3d);
      if(!running) return;

      const forward = keys['w'] || keys['arrowup'];
      const back = keys['s'] || keys['arrowdown'];
      const left = keys['a'] || keys['arrowleft'];
      const right = keys['d'] || keys['arrowright'];

      if(left) heading += 0.04;
      if(right) heading -= 0.04;

      const speed = 0.06;
      if(forward){
        car.position.x += Math.sin(heading) * speed;
        car.position.z += Math.cos(heading) * speed;
      }
      if(back){
        car.position.x -= Math.sin(heading) * speed * 0.7;
        car.position.z -= Math.cos(heading) * speed * 0.7;
      }
      car.position.x = Math.max(-bound, Math.min(bound, car.position.x));
      car.position.z = Math.max(-bound, Math.min(bound, car.position.z));
      car.rotation.y = heading;

      const camOffset = new THREE.Vector3(-Math.sin(heading) * 4.2, 3.2, -Math.cos(heading) * 4.2);
      const desiredCamPos = car.position.clone().add(camOffset);
      camera.position.lerp(desiredCamPos, 0.08);
      camera.lookAt(car.position.x, 0.5, car.position.z);

      const t = performance.now() * 0.002;
      collectibles.forEach(s => {
        if(!s.visible) return;
        s.position.y = s.userData.baseY + Math.sin(t + s.userData.phase) * 0.08;
        const dx = s.position.x - car.position.x;
        const dz = s.position.z - car.position.z;
        if(Math.sqrt(dx*dx + dz*dz) < 0.9){
          s.visible = false;
          collected++;
          collectCountEl.textContent = collected;
        }
      });

      renderer.render(scene, camera);
    }
    animate3d();
  })();

  // ---------- Confetti ----------
  function launchConfetti(x, y, count){
    count = count || 26;
    const colors = ['#00FF99', '#00CC7A', '#FFFFFF', '#66FFC2', '#00FF99'];
    for(let i = 0; i < count; i++){
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const size = 6 + Math.random() * 6;
      piece.style.width = size + 'px';
      piece.style.height = (size * 0.4) + 'px';
      piece.style.background = colors[Math.floor(Math.random()*colors.length)];
      piece.style.left = x + 'px';
      piece.style.top = y + 'px';
      document.body.appendChild(piece);
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 140;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 40;
      const rot = Math.random() * 720 - 360;
      piece.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity:1 },
        { transform: `translate(${dx}px, ${dy + 220}px) rotate(${rot}deg)`, opacity:0 }
      ], { duration: 900 + Math.random()*400, easing:'cubic-bezier(.2,.8,.3,1)' });
      setTimeout(() => piece.remove(), 1400);
    }
  }

  // ---------- Cursor glow (hero) ----------
  (function(){
    const heroEl = document.querySelector('.hero');
    const glow = document.getElementById('cursorGlow');
    if(!heroEl || !glow) return;
    heroEl.addEventListener('mousemove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      glow.style.left = (e.clientX - rect.left) + 'px';
      glow.style.top = (e.clientY - rect.top) + 'px';
      glow.style.opacity = 1;
    });
    heroEl.addEventListener('mouseleave', () => { glow.style.opacity = 0; });
  })();

  // ---------- Tilt cards ----------
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${py * -8}deg) rotateY(${px * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // ---------- Scroll reveal ----------
  (function(){
    const targets = document.querySelectorAll('section:not(.hero)');
    targets.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(el => io.observe(el));
  })();
const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = +counter.dataset.target;

        let current = 0;

        const increment = Math.max(1, Math.ceil(target / 80));

        const update = () => {

            current += increment;

            if (current >= target) {

                counter.innerText = target + "+";

            } else {

                counter.innerText = current;

                requestAnimationFrame(update);

            }

        };

        update();

        observer.unobserve(counter);

    });

}, { threshold: 0.5 });

counters.forEach(counter => observer.observe(counter));

/* ==========================================
   CINEMATIC FOOTER
========================================== */

// Back To Top
const backToTop = document.getElementById("backToTop");

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// Footer Reveal
const footer = document.querySelector(".cinematic-footer");

if (footer) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                footer.classList.add("footer-visible");

            }

        });

    }, {

        threshold: .15

    });

    observer.observe(footer);

}

// Magnetic Buttons
document.querySelectorAll(".footer-btn").forEach(button => {

    button.addEventListener("mousemove", (e) => {

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        button.style.setProperty("--x", x + "px");
        button.style.setProperty("--y", y + "px");

    });

});

// Parallax Background Text
window.addEventListener("scroll", () => {

    const giant = document.querySelector(".footer-bg-text");

    if (!giant) return;

    const rect = footer.getBoundingClientRect();

    const offset = rect.top * -0.08;

    giant.style.transform =
        `translateX(-50%) translateY(${offset}px)`;

});

// Aurora Animation
const greenGlow = document.querySelector(".footer-glow-green");
const blueGlow = document.querySelector(".footer-glow-blue");

function animateGlow(time){

    if(greenGlow){

        greenGlow.style.transform =
        `translateY(${Math.sin(time*0.0005)*25}px)`;

    }

    if(blueGlow){

        blueGlow.style.transform =
        `translateY(${Math.cos(time*0.00045)*20}px)`;

    }

    requestAnimationFrame(animateGlow);

}

requestAnimationFrame(animateGlow);

const music = document.getElementById("bgMusic");
const widget = document.getElementById("spotifyWidget");

music.volume = 0.5;

widget.addEventListener("click",()=>{

    if(music.paused){

        music.play();

        widget.classList.add("playing");

    }else{

        music.pause();

        widget.classList.remove("playing");

    }

});



