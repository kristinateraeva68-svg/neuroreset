function show(n) {
  for (var i = 1; i !== 6; i++) {
    document.getElementById('p' + i).style.display = (i === n) ? 'block' : 'none';
    document.getElementById('b' + i).className = (i === n) ? 'act' : '';
  }
  if (n === 2) makeGrid();
  if (n === 5) makePops();
}
var timer1;
function startBreath() {
  clearTimeout(timer1);
  var step = 0, c = document.getElementById('c'), st = document.getElementById('st');
  function next() {
    step++;
    if (step === 13) { c.style.transform = 'scale(1)'; c.innerText = 'Готово'; st.innerText = 'Пульс спокойнее!'; return; }
    var p = step % 3;
    if (p === 1) { st.innerText = 'ВДОХ носом (3 сек)'; c.style.transform = 'scale(1.4)'; c.innerText = 'Вдох'; timer1 = setTimeout(next, 3000); }
    else if (p === 2) { st.innerText = 'ДОВДОХ носом! (1.5 сек)'; c.style.transform = 'scale(1.75)'; c.innerText = 'Довдох'; timer1 = setTimeout(next, 1500); }
    else { st.innerText = 'Медленный ВЫДОХ ртом (5 сек)'; c.style.transform = 'scale(1)'; c.innerText = 'Выдох'; timer1 = setTimeout(next, 5000); }
  }
  next();
}
var cur = 1, sec = 0, intv;
function makeGrid() {
  clearInterval(intv); cur = 1; sec = 0;
  document.getElementById('target').innerText = '1'; document.getElementById('tm').innerText = '0';
  document.getElementById('s-res').style.display = 'none';
  var g = document.getElementById('grid'); g.innerHTML = '';
  var arr = []; for (var i = 1; i !== 26; i++) arr.push(i);
  arr.sort(function() { return Math.random() - 0.5; });
  for (var j = 0; j !== 25; j++) {
    var d = document.createElement('div'); d.className = 'cell'; d.innerText = arr[j];
    d.onclick = function() {
      var val = parseInt(this.innerText);
      if (cur === 1 && val === 1) intv = setInterval(function() { sec++; document.getElementById('tm').innerText = sec; }, 1000);
      if (val === cur) {
        this.className = 'cell ok'; cur++;
        if (cur === 26) {
          clearInterval(intv); document.getElementById('target').innerText = 'Финиш!';
          var sr = document.getElementById('s-res'); sr.style.display = 'block';
          sr.innerText = 'Готово (' + sec + ' сек): Фокус переключен!';
        } else document.getElementById('target').innerText = cur;
      }
    };
    g.appendChild(d);
  }
}
function consult(t) {
  for (var i = 1; i !== 9; i++) document.getElementById('ans' + i).style.display = (i === t) ? 'block' : 'none';
}
function checkStress() {
  var s = parseInt(document.getElementById('q1').value) + parseInt(document.getElementById('q2').value) + parseInt(document.getElementById('q3').value);
  document.getElementById('st-green').style.display = (s === 0 || s === 1) ? 'block' : 'none';
  document.getElementById('st-yellow').style.display = (s === 2 || s === 3) ? 'block' : 'none';
  document.getElementById('st-red').style.display = (s === 4 || s === 5) ? 'block' : 'none';
}
var quotes = [
  '1/10. У старшеклассников, умеющих называть свои эмоции, симптомы стресса встречаются почти в два раза реже.',
  '2/10. 80 процентов твоих ровесников так же боятся не успеть и чувствуют себя потерянными, просто молчат об этом.',
  '3/10. Если делать хотя бы 1 процент от дела каждый день, за год результат вырастет в 37 раз.',
  '4/10. Ни один выбор в 16 лет не окончательный. Ты имеешь полное право передумать и сменить путь в любом возрасте.',
  '5/10. Во время глубокого сна мозг очищается от усталости и переносит знания в долговременную память.',
  '6/10. Ошибаться и менять планы — не провал, а нормальный способ понять, чего ты хочешь на самом деле.',
  '7/10. Ты не обязан вывозить всё на 100 процентов без пауз. Бывают дни, когда просто встать и умыться — нормальный итог.',
  '8/10. После каждого отвлечения на телефон мозгу нужно около 15 минут, чтобы заново собрать концентрацию.',
  '9/10. Сравнивать свой черновик с чужим готовым результатом — ловушка. Ты видишь чужой финиш, но не ошибки за кадром.',
  '10/10. Волнение значит только то, что тебе не плевать. Ты уже справлялся со сложным раньше — пройдешь и этот шаг.'
];
var qIdx = 0;
function nextQuote() { document.getElementById('quote-box').innerText = quotes[qIdx]; qIdx = (qIdx + 1) % quotes.length; }
function makePops() {
  var pg = document.getElementById('pop-grid'); pg.innerHTML = '';
  for (var i = 0; i !== 15; i++) {
    var p = document.createElement('div'); p.className = 'pop';
    p.onclick = function() {
      try {
        var ctx = new (window.AudioContext || window.webkitAudioContext)();
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.setValueAtTime(480, ctx.currentTime);
        o.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.08);
        g.gain.setValueAtTime(0.25, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.08);
      } catch(e) {}
      this.className = (this.className.indexOf('popped') === -1) ? 'pop popped' : 'pop';
    };
    pg.appendChild(p);
  }
}
show(1);
