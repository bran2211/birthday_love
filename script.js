// ====== PERSONALIZA AQUÍ ======
const GIRL_NAME = "Para el amor de mi vida:";
const START_DATE = "2003-02-23T00:00:00"; // YYYY-MM-DDTHH:mm:ss
const MESSAGE_LINES = [
  "Si pudiera elegir un lugar seguro, sería a su lado.",
  "Cuanto más tiempo estoy con usted, más la amo.",
  "",
  "— Desde ya celebro su cumpleaños, estoy tan emocionado por otro año más de vida que Dios le permite, créame que soy tan feliz de poder celebrarlo & me gustaria poder... ✨",
  "Invitarla a celebrar su día junto a mi, ya que yo aparté ese día tan especial para poder estar con usted mi amor",
"Si volviera a empezar mi historia, la volvería a elegir a usted sin dudarlo.",
"Porque no es solo mi novia… es mi paz, mi alegría & mi motivación diaria.",

"Gracias por hacer que cada día conmigo tenga sentido.❤️"

];
// ==============================

const stage = document.getElementById("stage");
const btn = document.getElementById("startBtn");
const toName = document.getElementById("toName");
const typeText = document.getElementById("typeText");

const elD = document.getElementById("d");
const elH = document.getElementById("h");
const elM = document.getElementById("m");
const elS = document.getElementById("s");

toName.textContent = GIRL_NAME;

btn.addEventListener("click", async () => {
  stage.classList.add("is-started");

  growTree();
  startHeart();

  await wait(4500);
  stage.classList.add("show-letter");
  typewriter(MESSAGE_LINES.join("\n"), typeText, 22);

  startCounter();
});

function growTree(){
  const trunk = document.querySelector(".trunk");

  trunk.animate(
    [
      { transform:"translateX(-50%) scaleY(0)" },
      { transform:"translateX(-50%) scaleY(1)" }
    ],
    { duration: 3000, easing: "cubic-bezier(.2,.9,.2,1)", fill:"forwards" }
  );

  const anim = (sel, from, to, delay, duration=1100) => {
    const el = document.querySelector(sel);
    if(!el) return;
    el.animate(
      [{ transform: from }, { transform: to }],
      { duration, delay, easing:"cubic-bezier(.2,.9,.2,1)", fill:"forwards" }
    );
  };

  // ramas (HACIA ARRIBA)
  anim(".b1","rotate(18deg) scaleX(0)","rotate(18deg) scaleX(1)",1200,1250);
  anim(".b2","rotate(-18deg) scaleX(0)","rotate(-18deg) scaleX(1)",1350,1250);

  anim(".b3","rotate(34deg) scaleX(0)","rotate(34deg) scaleX(1)",1650,1200);
  anim(".b4","rotate(-34deg) scaleX(0)","rotate(-34deg) scaleX(1)",1800,1200);

  anim(".b5","rotate(54deg) scaleX(0)","rotate(54deg) scaleX(1)",2100,1150);
  anim(".b6","rotate(-54deg) scaleX(0)","rotate(-54deg) scaleX(1)",2250,1150);

  // ramitas (HACIA ARRIBA)
  anim(".t1","rotate(64deg) scaleX(0)","rotate(64deg) scaleX(1)",2400,1050);
  anim(".t5","rotate(-64deg) scaleX(0)","rotate(-64deg) scaleX(1)",2550,1050);

  anim(".t2","rotate(78deg) scaleX(0)","rotate(78deg) scaleX(1)",2650,1000);
  anim(".t6","rotate(-78deg) scaleX(0)","rotate(-78deg) scaleX(1)",2800,1000);

  anim(".t3","rotate(92deg) scaleX(0)","rotate(92deg) scaleX(1)",2880,980);
  anim(".t7","rotate(-92deg) scaleX(0)","rotate(-92deg) scaleX(1)",3030,980);

  anim(".t4","rotate(108deg) scaleX(0)","rotate(108deg) scaleX(1)",3100,960);
  anim(".t8","rotate(-108deg) scaleX(0)","rotate(-108deg) scaleX(1)",3250,960);
}

function typewriter(text, el, speed=18){
  el.textContent = "";
  let i = 0;
  const t = setInterval(() => {
    el.textContent += text[i] ?? "";
    i++;
    if(i > text.length) clearInterval(t);
  }, speed);
}

function startCounter(){
  const start = new Date(START_DATE).getTime();

  function tick(){
    const now = Date.now();
    const diff = Math.max(0, now - start);

    const sec = Math.floor(diff / 1000);
    const days = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;

    elD.textContent = days;
    elH.textContent = hours.toString().padStart(2,"0");
    elM.textContent = mins.toString().padStart(2,"0");
    elS.textContent = secs.toString().padStart(2,"0");
  }

  tick();
  setInterval(tick, 1000);
}

/* ===== Corazón grande y centrado ===== */
/* ===== Corazón bonito, notorio, más ancho + animación (reveal + pétalos) ===== */
function startHeart(){
  const canvas = document.getElementById("heartCanvas");
  const ctx = canvas.getContext("2d");

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);

  canvas.width = Math.floor(rect.width * dpr);
  canvas.height = Math.floor(rect.height * dpr);

  ctx.setTransform(1,0,0,1,0,0);
  ctx.scale(dpr, dpr);

  const W = rect.width;
  const H = rect.height;

  // ✅ centrado con el tronco
  const centerX = W * 0.50;
  const centerY = H * 0.41; // un poco más arriba (se ve más “árbol”)

  // ✅ tamaño base del corazón
  const scale = Math.min(W, H) * 0.245; // notorio sin pasarse

  // ✅ hacerlo más ancho (sin hacerlo más alto)
  const WIDE = 1.18;  // 1.12 suave, 1.18 bonito, 1.25 muy ancho
  const TALL = 1.00;

  // ✅ más lleno / saturado (equilibrado para que no se trabe)
  const targetPoints = 9800; // 9000-11000 recomendado
  const step = 0.031;        // 0.028 más denso, 0.034 más ligero

  // ✅ animación suave “como antes”
  let reveal = 0;
  const revealSpeed = 75;    // 65 más lento, 85 más rápido

  const pts = makeFilledHeartPointsDense(targetPoints, step);
  const petals = [];

  function drawTinyHeart(x, y, size, rot, alpha, tone){
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = tone ? "#ff6aa6" : "#ff2e74";

    ctx.beginPath();
    ctx.moveTo(0, -size * 0.25);
    ctx.bezierCurveTo(size*0.55, -size*0.95, size*1.25, -size*0.15, 0, size*0.95);
    ctx.bezierCurveTo(-size*1.25, -size*0.15, -size*0.55, -size*0.95, 0, -size*0.25);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnPetals(){
    // un poquito menos para que se vea elegante y no “ensucie”
    for(let i=0;i<8;i++){
      const idx = Math.floor(Math.random() * Math.max(1, Math.min(reveal, pts.length)));
      const p = pts[idx];

      petals.push({
        x: centerX + (p.x * scale * WIDE) + rand(-10,10),
        y: centerY - (p.y * scale * TALL) + rand(-10,10),
        vx: rand(-0.32,0.32),
        vy: rand(-0.95,-0.25),
        a: rand(0.55, 0.92),
        size: rand(2.6, 5.0),
        rot: rand(-0.9, 0.9),
        life: rand(95, 210),
        tone: Math.random() < 0.55
      });
    }
  }

  function draw(){
    ctx.clearRect(0,0,W,H);

    // se construye progresivo
    reveal = Math.min(pts.length, reveal + revealSpeed);

    // corazón lleno de corazoncitos (más ancho)
    for(let i=0;i<reveal;i++){
      const p = pts[i];
      const x = centerX + (p.x * scale * WIDE);
      const y = centerY - (p.y * scale * TALL);
      drawTinyHeart(x, y, p.size, p.rot, p.alpha, p.tone);
    }

    // pétalos flotando
    if(reveal > 520) spawnPetals();

    for(let i=petals.length-1;i>=0;i--){
      const o = petals[i];
      o.x += o.vx;
      o.y += o.vy;
      o.vy += 0.011;
      o.life -= 1;

      const fade = Math.max(0, o.life/210);
      drawTinyHeart(o.x, o.y, o.size, o.rot, o.a * fade, o.tone);

      if(o.life <= 0) petals.splice(i,1);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  draw();

  function makeFilledHeartPointsDense(target, step){
    const out = [];
    for(let y=-1.10; y<=1.35; y+=step){
      for(let x=-1.25; x<=1.25; x+=step){
        const jx = x + rand(-step*0.35, step*0.35);
        const jy = y + rand(-step*0.35, step*0.35);

        const a = (jx*jx + jy*jy - 1);
        const inside = (a*a*a - jx*jx*jy*jy*jy) <= 0;
        if(!inside) continue;

        out.push({
          x: jx,
          y: jy,
          rot: rand(-0.20, 0.20),
          tone: Math.random() < 0.55,
          alpha: 0.93 + rand(-0.04, 0.04), // saturado pero suave
          size: 2.05 + rand(0.0, 1.25)
        });

        if(out.length >= target) return out;
      }
    }
    return out;
  }

  function rand(a,b){ return a + Math.random()*(b-a); }
}

function wait(ms){ return new Promise(res => setTimeout(res, ms)); }