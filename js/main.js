 // ====== SCRIPTS: Modal controls + Project logic ====== 
 
    /* ---------- Modal open/close with small anime.js animation ---------- */

document.addEventListener('DOMContentLoaded', () => {
  
   document.querySelectorAll('.open-modal').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.querySelector(btn.dataset.target);
        if (!target) return;
        target.classList.add('active');
        // quick scale in animation
        const box = target.querySelector('div');
        if (box) {
          box.style.transformOrigin = 'center';
          anime.remove(box);
          anime({
            targets: box,
            scale: [0.96, 1],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuad'
          });
        }
      });
    });

    document.querySelectorAll('.close-modal').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal');
        if (!modal) return;
        // scale out animation
        const box = modal.querySelector('div');
        if (box) {
          anime({
            targets: box,
            scale: [1, 0.96],
            opacity: [1, 0],
            duration: 180,
            easing: 'easeInQuad',
            complete: () => modal.classList.remove('active')
          });
        } else {
          modal.classList.remove('active');
        }
      });
    });

    // Close modal on backdrop click (but not when clicking inside the box)
    document.querySelectorAll('.modal').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          const box = modal.querySelector('div');
          if (box) {
            anime({
              targets: box,
              scale: [1, 0.96],
              opacity: [1, 0],
              duration: 180,
              easing: 'easeInQuad',
              complete: () => modal.classList.remove('active')
            });
          } else {
            modal.classList.remove('active');
          }
        }
      });
    });

    /* ---------- 01 Color Changer ---------- */
    (function(){
      const modal = document.getElementById('modal-01');
      if (!modal) return;
      const colorEls = modal.querySelectorAll('[data-color]');
      const box = modal.querySelector('.color');
      const reset = modal.querySelector('#reset-01');
      const picker = modal.querySelector('#colorPicker-01');

      colorEls.forEach(el => {
        el.addEventListener('click', () => {
          box.style.backgroundColor = el.dataset.color;
        });
      });
      reset.addEventListener('click', () => { box.style.backgroundColor = 'white'; });
      picker.addEventListener('input', (e) => { box.style.backgroundColor = e.target.value; });
    })();

    /* ---------- 02 Digital Clock ---------- */
    const timeEl = document.getElementById("time");
    const dateEl = document.getElementById("date");
    const daysFa = ["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنج‌شنبه","جمعه","شنبه"];
    const monthsFa = ["ژانویه","فوریه","مارس","آوریل","می","ژوئن","ژوئیه","اوت","سپتامبر","اکتبر","نوامبر","دسامبر"];
    function pad(num){ return String(num).padStart(2,'0'); }
    function updateClock(){
      const now = new Date();
      const h = pad(now.getHours()), m = pad(now.getMinutes()), s = pad(now.getSeconds());
      if(timeEl) timeEl.textContent = `${h}:${m}:${s}`;
      const weekday = daysFa[now.getDay()] || '';
      const d = now.getDate(), mo = now.getMonth(), y = now.getFullYear();
      if(dateEl) dateEl.textContent = `${weekday}، ${d} ${monthsFa[mo]} ${y}`;
    }
    setInterval(updateClock, 1000);
    updateClock();

    /* ---------- 03 Captcha ---------- */
    (function(){
      const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      let captcha = "";
      const display = document.getElementById('captchaText');
      const input = document.getElementById('captchaInput');
      const msg = document.getElementById('captchaMsg');
      function gen(){
        captcha = "";
        for(let i=0;i<5;i++) captcha += chars.charAt(Math.floor(Math.random()*chars.length));
        display.textContent = captcha;
        msg.textContent = "";
        if(input) input.value = "";
      }
      document.getElementById('captchaGenerate').addEventListener('click', gen);
      document.getElementById('captchaRefreshBtn').addEventListener('click', gen);
      document.getElementById('captchaCheckBtn').addEventListener('click', ()=>{
        if(!input) return;
        if(input.value.trim() === "") { msg.textContent = "مقداری وارد نشده است"; return; }
        if(input.value.trim() === captcha) {
          msg.textContent = "✅ درست وارد شد!";
          msg.classList.remove('text-red-500');
          msg.classList.add('text-green-600');
        } else {
          msg.textContent = "❌ اشتباه است. دوباره تلاش کنید.";
          msg.classList.remove('text-green-600');
          msg.classList.add('text-red-500');
          gen();
        }
      });
      // initial
      gen();
    })();

    /* ---------- 04 BMI Calculator ---------- */
    (function(){
      const calcBtn = document.getElementById('bmiCalc');
      const resultBox = document.getElementById('bmiResult');
      calcBtn.addEventListener('click', ()=>{
        const w = parseFloat(document.getElementById('weight').value);
        const h = parseFloat(document.getElementById('height').value);
        if(!w || !h){ resultBox.textContent = 'لطفاً وزن و قد را به‌درستی وارد کنید.'; return; }
        const h_m = h / 100;
        const bmi = w / (h_m*h_m);
        const bmiRounded = Math.round(bmi * 10) / 10;
        let category = '';
        if (bmi < 18.5) category = 'کم‌وزن';
        else if (bmi < 25) category = 'نرمال';
        else if (bmi < 30) category = 'اضافه‌وزن';
        else category = 'چاقی';
        resultBox.innerHTML = `<strong>BMI:</strong> ${bmiRounded} — <strong>دسته:</strong> ${category}`;
      });
    })();

    /* ---------- 05 Counter ---------- */
    (function(){
      let count = 0;
      const display = document.getElementById('counterDisplay');
      const addBtn = document.getElementById('addBtn');
      const removeBtn = document.getElementById('removeBtn');
      const resetBtnLocal = document.getElementById('resetBtn05');

      function render(){ display.textContent = count; }
      addBtn.addEventListener('click', ()=>{ count++; render(); });
      removeBtn.addEventListener('click', ()=>{ if(count>0) count--; render(); });
      resetBtnLocal.addEventListener('click', ()=>{ count = 0; render(); });
      render();

      // expose reset function for top-level shortcut button
      window.resetCounter = () => { count = 0; render(); };
    })();

    /* ---------- 06 Image Gallery ----------
       lightbox2 is included above. No extra JS needed.
    ---------- */

    /* ---------- 07 Quote Generator ---------- */
    (function(){
      const quotes = [
        "هر روز یک فرصت تازه است.",
        "یاد گرفتن هرگز متوقف نمی‌شود.",
        "پشتکار، کلید موفقیت است.",
        "خوشبختی در قدم‌های کوچک است.",
        "برای تغییر، باید حرکت کنی.",
        "زمان را ارزشمند بدان."
      ];
      const quoteEl = document.getElementById('quoteText');
      const btn = document.getElementById('nextQuote');
      function gen(){
        const q = quotes[Math.floor(Math.random()*quotes.length)];
        if(quoteEl) quoteEl.textContent = q;
      }
      btn.addEventListener('click', gen);
      gen();
      // expose generateQuote for quick top-level button
      window.generateQuote = gen;
    })();

    /* ---------- 08 Password Strength Checker ---------- */
    (function(){
      const input = document.getElementById('pwInput');
      const fill = document.getElementById('pwFill');
      const scoreText = document.getElementById('pwScore');
      const tips = document.getElementById('pwTips');

      function checkPassword(pw){
        if(!pw){ fill.style.width = '0%'; fill.style.background = '#ef4444'; scoreText.textContent='قدرت: —'; tips.textContent=''; return; }
        let score = 0;
        if(pw.length >= 8) score += 1;
        if(/[A-Z]/.test(pw)) score += 1;
        if(/[0-9]/.test(pw)) score += 1;
        if(/[^A-Za-z0-9]/.test(pw)) score += 1;
        if(pw.length >= 12) score += 1;

        // score 0..5 -> percent
        const percent = (score / 5) * 100;
        fill.style.width = percent + '%';
        let color = '#ef4444';
        let level = 'ضعیف';
        if (score >= 4){ color = '#16a34a'; level = 'خیلی قوی'; }
        else if (score === 3){ color = '#f59e0b'; level = 'متوسط'; }
        else if (score === 2){ color = '#fb923c'; level = 'ضعیف-متوسط'; }
        fill.style.background = color;
        scoreText.textContent = `قدرت: ${level}`;
        const suggestions = [];
        if (pw.length < 8) suggestions.push('طول رمز باید حداقل 8 باشد.');
        if (!/[A-Z]/.test(pw)) suggestions.push('از حروف بزرگ استفاده کن.');
        if (!/[0-9]/.test(pw)) suggestions.push('اعداد به رمز اضافه کن.');
        if (!/[^A-Za-z0-9]/.test(pw)) suggestions.push('از نمادها (#@$...) استفاده کن.');
        tips.textContent = suggestions.slice(0,2).join(' ');
      }

      input.addEventListener('input', (e) => checkPassword(e.target.value));
      // expose for modal clear
      window.checkPassword = checkPassword;
    })();

    /* ---------- 09 Stopwatch ---------- */
    (function(){
      let startTime = 0, elapsed = 0, timerId = null;
      const display = document.getElementById('stopwatchDisplay');
      const startBtn = document.getElementById('swStart');
      const stopBtn = document.getElementById('swStop');
      const resetBtn = document.getElementById('swReset');

      function formatTime(ms){
        const cent = Math.floor((ms % 1000) / 10);
        const seconds = Math.floor(ms / 1000) % 60;
        const minutes = Math.floor(ms / 60000) % 60;
        const hours = Math.floor(ms / 3600000);
        return `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}.${String(cent).padStart(2,'0')}`;
      }

      function tick(){
        elapsed = Date.now() - startTime;
        display.textContent = formatTime(elapsed);
      }

      startBtn.addEventListener('click', () => {
        if (timerId) return; // already running
        startTime = Date.now() - elapsed;
        timerId = setInterval(tick, 10);
      });

      stopBtn.addEventListener('click', () => {
        if (!timerId) return;
        clearInterval(timerId);
        timerId = null;
      });

      resetBtn.addEventListener('click', () => {
        clearInterval(timerId);
        timerId = null;
        elapsed = 0;
        display.textContent = formatTime(0);
      });

      // top-level reset function
      window.resetStopwatch = () => {
        clearInterval(timerId); timerId = null; elapsed = 0; display.textContent = formatTime(0);
      };
    })();


    // ==== Project 4: Hover Shape Transformer ====
const shapeBox = document.getElementById('shapeBox');
shapeBox.addEventListener('mouseenter', () => {
  shapeBox.classList.remove('rounded-md');
  shapeBox.classList.add('rounded-full', 'bg-pink-400');
});
shapeBox.addEventListener('mouseleave', () => {
  shapeBox.classList.remove('rounded-full', 'bg-pink-400');
  shapeBox.classList.add('rounded-md');
});

    /* ---------- Small accessibility niceties ---------- */
    // trap focus when modal open is out of scope here (lightweight demo)
    // but we close modals on esc:
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(m => {
          const box = m.querySelector('div');
          if (box) {
            anime({
              targets: box,
              scale: [1, 0.96],
              opacity: [1, 0],
              duration: 120,
              easing: 'easeInQuad',
              complete: () => m.classList.remove('active')
            });
          } else m.classList.remove('active');
        });
      }
    });
 

  //--- Lightbox config (optional) 
 
    // lightbox options (from lightbox2)
    if (window.lightbox) {
      lightbox.option({
        'resizeDuration': 200,
        'wrapAround': true,
        'albumLabel': "تصویر %1 از %2"
      });
    }
 

  <footer class="text-center text-sm text-gray-500 py-8">
    ساخته شده با ❤️ — باز کن و تست کن — نیاز به تغییر یا افزودن پروژه داری؟ بگو تا برات ارتقا بدم.
  </footer>

  
// ==== Dark Mode Toggle ====
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  if (document.documentElement.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// ==== Color Theme Switch ====
const themeCircles = document.querySelectorAll('.theme-circle');
const cards = document.querySelectorAll('.card');

themeCircles.forEach(circle => {
  circle.addEventListener('click', () => {
    const color = circle.dataset.color;

    cards.forEach(card => {
      // حذف کلاس‌های رنگ قبلی
      card.classList.remove('theme-red','theme-green','theme-blue','theme-pink');
      // اضافه کردن کلاس جدید
      card.classList.add(`theme-${color}`);
    });
  });
});

// ==== بازیابی تم Dark هنگام لود ====
if (localStorage.getItem('theme') === 'dark') {
  document.documentElement.classList.add('dark');
}


});
   