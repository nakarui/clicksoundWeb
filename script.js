const c = document.getElementById("c");
const ctx = c.getContext("2d");
let W, H;
resize();
window.onresize = resize;

function resize() {
  W = innerWidth;
  H = innerHeight;
  c.width = W;
  c.height = H;
}

let drops = [];
let hue = 0;

c.onclick = e => {
  drops.push({ x: e.clientX, y: e.clientY, r: 0, color: `hsl(${hue},100%,60%)` });
  hue = (hue + 40) % 360;
  playPoron(); // ← 優しい音を鳴らす
};

function playPoron() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  // ランダムで少し音程を変える
  osc.frequency.value = 400 + Math.random() * 200;

  // 音の形をサイン波（やわらかい音）
  osc.type = "sine";

  // 音の強さ（ふわっと減衰）
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);

  // 接続
  osc.connect(gain).connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 1.2);
}

function draw() {
  ctx.fillStyle = "rgba(10,10,10,0.2)";
  ctx.fillRect(0, 0, W, H);

  drops.forEach(d => {
    d.r += 2;
    ctx.strokeStyle = d.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.stroke();
  });

  drops = drops.filter(d => d.r < 200);
  requestAnimationFrame(draw);
}

draw();
