(function () {
  "use strict";

  // --- Elements ---
  var mainCard = document.getElementById("mainCard");
  var yesBtn = document.getElementById("yesBtn");
  var noBtn = document.getElementById("noBtn");
  var noButtonContainer = document.getElementById("noButtonContainer");
  var celebrationOverlay = document.getElementById("celebrationOverlay");
  var gifsContainer = document.getElementById("gifsContainer");
  var noHoverGifs = document.getElementById("noHoverGifs");
  var copyLinkBtn = document.getElementById("copyLinkBtn");
  var copyFeedback = document.getElementById("copyFeedback");
  var resetBtn = document.getElementById("resetBtn");

  var isCelebrationActive = false;
  var noButtonScale = 1;
  var yesButtonScale = 1;

  // Single GIF added around the card each time the user hovers the "No" button. Replace with your URL.
  var NO_HOVER_GIF_URL = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdWdrbHBkNXVzMWY0MWNqazVmYXFhNTBocm1qMW4zbWlhaDlueTJvdCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/901mxGLGQN2PyCQpoc/giphy.gif";

  // Replace with your own GIF URLs (one per line). Each GIF is shown once, no repeats.
  var GIF_URLS = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYzAxYnptMGk3eDM0bGdheXlzZmtpOGJwMGtpcm5xNW1xcjFwZXN6aCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3UkqVq3F50bVCi9URl/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYzAxYnptMGk3eDM0bGdheXlzZmtpOGJwMGtpcm5xNW1xcjFwZXN6aCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/TjSPQgowhhJdHgvnwA/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYzAxYnptMGk3eDM0bGdheXlzZmtpOGJwMGtpcm5xNW1xcjFwZXN6aCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gXXFrjHFJIMoqKr8UT/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cGdtbnlodndjOGI5eWxhYTRmNjF0ZzVtNGlzNDBodWI5d2tsaWU2ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/kvrvnB158J4fm/giphy.gif",
    "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3RnaWV4aWNjcHg3NXA5cGF1MXNnNGVjZHp4NzRhYTB3ZXdmemFmbCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/MDJ9IbxxvDUQM/giphy.gif",
  ];

  var FEEDBACK_DURATION_MS = 2000;

  // Fixed positions around the center message (x%, y%) so GIFs sit close to the text
  var CELEBRATION_GIF_POSITIONS = [
    { x: 28, y: 38 },
    { x: 72, y: 38 },
    { x: 28, y: 62 },
    { x: 72, y: 62 },
    { x: 18, y: 50 },
    { x: 82, y: 50 },
    { x: 50, y: 28 },
    { x: 50, y: 72 },
  ];

  // --- Runaway "No" button (container is centered in card; coords relative to container center) ---
  function getSafePosition() {
    var cardRect = mainCard.getBoundingClientRect();
    var btnRect = noBtn.getBoundingClientRect();
    var padding = 16;
    var halfW = cardRect.width / 2 - btnRect.width / 2 - padding;
    var halfH = cardRect.height / 2 - btnRect.height / 2 - padding;
    if (halfW < 5) halfW = 5;
    if (halfH < 5) halfH = 5;
    var x = -halfW + Math.random() * (2 * halfW);
    var y = -halfH + Math.random() * (2 * halfH);
    return { x: x, y: y };
  }

  function moveNoButton() {
    var pos = getSafePosition();
    noBtn.style.left = "50%";
    noBtn.style.top = "50%";
    noBtn.style.transform = "translate(calc(-50% + " + pos.x + "px), calc(-50% + " + pos.y + "px))";
  }

  function placeAroundCard() {
    var cardRect = mainCard.getBoundingClientRect();
    var margin = 24;
    var gifSize = 120;
    var pad = gifSize / 2 + margin;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var left = cardRect.left - pad;
    var right = cardRect.right + pad;
    var top = cardRect.top - pad;
    var bottom = cardRect.bottom + pad;
    var zones = [];
    if (left > 0) zones.push({ x: function () { return Math.random() * left; }, y: function () { return Math.random() * vh; } });
    if (right < vw) zones.push({ x: function () { return right + Math.random() * (vw - right); }, y: function () { return Math.random() * vh; } });
    if (top > 0) zones.push({ x: function () { return Math.random() * vw; }, y: function () { return Math.random() * top; } });
    if (bottom < vh) zones.push({ x: function () { return Math.random() * vw; }, y: function () { return bottom + Math.random() * (vh - bottom); } });
    if (zones.length === 0) return { x: Math.random() * vw, y: Math.random() * vh };
    var zone = zones[Math.floor(Math.random() * zones.length)];
    return { x: zone.x(), y: zone.y() };
  }

  function addNoHoverGif() {
    if (!noHoverGifs || isCelebrationActive) return;
    var img = document.createElement("img");
    img.src = NO_HOVER_GIF_URL;
    img.alt = "";
    img.className = "gif-item";
    var pos = placeAroundCard();
    img.style.left = pos.x + "px";
    img.style.top = pos.y + "px";
    noHoverGifs.appendChild(img);
  }

  noBtn.addEventListener("mouseenter", function () {
    if (isCelebrationActive) return;
    addNoHoverGif();
    moveNoButton();

    noButtonScale *= 0.9;
    yesButtonScale += 0.1;
    noBtn.style.transform += " scale(" + noButtonScale + ")";
    
    var yesBtnStyle = window.getComputedStyle(yesBtn);
    var yesBtnFontSize = parseFloat(yesBtnStyle.fontSize);
    var yesBtnPaddingLeft = parseFloat(yesBtnStyle.paddingLeft);

    var cardRect = mainCard.getBoundingClientRect();
    var buttonsWrapperRect = document.querySelector('.buttons-wrapper').getBoundingClientRect();
    var noBtnRect = noBtn.getBoundingClientRect();
    
    var maxYesWidth = buttonsWrapperRect.width - noBtnRect.width - 30; 
    var currentYesWidth = yesBtn.getBoundingClientRect().width;

    if (currentYesWidth < maxYesWidth) {
        yesBtn.style.transform = "scale(" + yesButtonScale + ")";
    }
  });

  noBtn.addEventListener("mousemove", function (e) {
    if (isCelebrationActive) return;
    var rect = noBtn.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var dx = e.clientX - cx;
    var dy = e.clientY - cy;
    if (dx * dx + dy * dy < 80 * 80) moveNoButton();
  });

  // --- "Yes" click: celebration (each GIF once, no repeat; placed around edges, center clear) ---
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function spawnGifs() {
    gifsContainer.innerHTML = "";
    var urls = shuffle(GIF_URLS);
    var positions = CELEBRATION_GIF_POSITIONS;
    for (var i = 0; i < urls.length; i++) {
      var img = document.createElement("img");
      img.src = urls[i];
      img.alt = "";
      img.className = "gif-item float-delay-" + (1 + (i % 5));
      var pos = positions[i % positions.length];
      img.style.left = pos.x + "%";
      img.style.top = pos.y + "%";
      gifsContainer.appendChild(img);
    }
  }

  yesBtn.addEventListener("click", function () {
    isCelebrationActive = true;
    noHoverGifs.innerHTML = "";
    noBtn.disabled = true;
    mainCard.classList.add("hidden");
    celebrationOverlay.hidden = false;
    celebrationOverlay.setAttribute("aria-hidden", "false");
    spawnGifs();
  });

  // --- Copy link ---
  copyLinkBtn.addEventListener("click", function () {
    var url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        function () {
          showCopyFeedback();
        },
        function () {
          fallbackCopy(url);
        }
      );
    } else {
      fallbackCopy(url);
    }
  });

  // --- Reset button ---
  resetBtn.addEventListener("click", function () {
    window.location.reload();
  });

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showCopyFeedback();
    } catch (err) {}
    document.body.removeChild(ta);
  }

  function showCopyFeedback() {
    copyFeedback.classList.add("visible");
    setTimeout(function () {
      copyFeedback.classList.remove("visible");
    }, FEEDBACK_DURATION_MS);
  }
})();
