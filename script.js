const textEl = document.getElementById("mainText");
const btn = document.getElementById("actionBtn");

/* STORY FLOW */
let scenes = [
  "Initializing Universe...",
  "Searching for someone special...",
  "Match Found 💖",
  "Shezadi Gulafsha Tabassum ✨",
  "Loading Personality...",
  "Kind ❤️ Funny 😂 Caring 💕",
  "Conclusion:",
  "She is amazing 💖",
  "Wait...",
  "Today is not a normal day...",
  "It's YOUR DAY 🎂",
  "Happy Birthday 🎉"
];

let index = 0;

/* TYPE EFFECT */
function typeText(text, callback) {
  textEl.innerHTML = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      textEl.innerHTML += text[i++];
      setTimeout(typing, 40);
    } else {
      callback && callback();
    }
  }

  typing();
}

/* NEXT SCENE */
function nextScene() {
  if (index < scenes.length) {
    typeText(scenes[index], () => {
      btn.classList.remove("hidden");
    });
    index++;
  } else {
    finalScene();
  }
}

btn.onclick = () => {
  btn.classList.add("hidden");
  nextScene();
};

/* START */
nextScene();

/* FINAL */
function finalScene() {
  typeText("You are one of the best things in my life ❤️", () => {
    celebrate();
  });
}

/* PARTICLE BG */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = Array.from({length: 100}, () => ({
  x: Math.random()*canvas.width,
  y: Math.random()*canvas.height,
  size: Math.random()*2
}));

function animateBG() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "white";

  stars.forEach(s => {
    ctx.fillRect(s.x, s.y, s.size, s.size);
    s.y += 0.2;
    if (s.y > canvas.height) s.y = 0;
  });

  requestAnimationFrame(animateBG);
}

animateBG();

/* CONFETTI */
function celebrate() {
  const c = document.getElementById("confetti");
  const ctx = c.getContext("2d");

  c.width = window.innerWidth;
  c.height = window.innerHeight;

  let particles = Array.from({length:200},()=>({
    x: Math.random()*c.width,
    y: Math.random()*c.height,
    size: Math.random()*5,
    speed: Math.random()*5
  }));

  function draw() {
    ctx.clearRect(0,0,c.width,c.height);
    ctx.fillStyle = "pink";

    particles.forEach(p=>{
      ctx.fillRect(p.x,p.y,p.size,p.size);
      p.y += p.speed;
      if(p.y>c.height) p.y=0;
    });

    requestAnimationFrame(draw);
  }

  draw();
}