/*
 *  =====================================================
 *  =   ZMACK'S CYBER ZONE - SCRIPTS                   =
 *  =   "Abandon all frames, ye who enter here"        =
 *  =====================================================
 */

// Boot sequence message in console
(function() {
  const bootSequence = `
%c
    ╔══════════════════════════════════════════════════════════════════╗
    ║                                                                  ║
    ║   ONO-SENDAI CYBERSPACE 7 ////////////// BIOS v2.049            ║
    ║                                                                  ║
    ╠══════════════════════════════════════════════════════════════════╣
    ║                                                                  ║
    ║   > Trode net calibration.............. OK                      ║
    ║   > Neural interface................... CONNECTED               ║
    ║   > Intrusion scanners................. ACTIVE                  ║
    ║   > Defensive constructs............... ARMED                   ║
    ║   > Goat familiar status............... NOMINAL                 ║
    ║                                                                  ║
    ╠══════════════════════════════════════════════════════════════════╣
    ║                                                                  ║
    ║          ZMACK INDUSTRIES PERSONAL CONSTRUCT v3.1               ║
    ║                                                                  ║
    ║   "The sky above the port was the color of television,         ║
    ║    tuned to a dead channel."                                    ║
    ║                                                                  ║
    ║   Welcome, console cowboy. The matrix has you.                  ║
    ║                                                                  ║
    ╚══════════════════════════════════════════════════════════════════╝
`;

  console.log(bootSequence, 'color: #00ff00; background: #000; font-family: monospace;');
})();

// Konami code easter egg
(function() {
  const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  let konamiIndex = 0;

  document.addEventListener('keydown', function(e) {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        activateKonamiMode();
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  function activateKonamiMode() {
    document.body.style.animation = 'rainbow-bg 2s linear infinite';

    const style = document.createElement('style');
    style.textContent = `
      @keyframes rainbow-bg {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
      }
    `;
    document.head.appendChild(style);

    alert('++ KONAMI MODE ACTIVATED ++\n\nYou found the secret!');

    setTimeout(function() {
      document.body.style.animation = '';
    }, 10000);
  }
})();

// Type writer effect for first visit
(function() {
  if (!sessionStorage.getItem('visited')) {
    sessionStorage.setItem('visited', 'true');

    // Could add typewriter intro here in the future
  }
})();

// Matrix rain effect on double-click (subtle easter egg)
(function() {
  let clickCount = 0;
  let clickTimer = null;

  document.addEventListener('click', function(e) {
    clickCount++;

    if (clickTimer) clearTimeout(clickTimer);

    clickTimer = setTimeout(function() {
      if (clickCount >= 3) {
        createMatrixRain();
      }
      clickCount = 0;
    }, 400);
  });

  function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.id = 'matrix-rain';
    canvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 10000;
      pointer-events: none;
      opacity: 0.3;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'ZMACK01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    function draw() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0f0';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(draw, 33);

    setTimeout(function() {
      clearInterval(interval);
      canvas.remove();
    }, 5000);
  }
})();

// GUESTBOOK VIRUS - Maximum chaos
function initiateSystemCompromise(e) {
  e.preventDefault();

  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'hack-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #000;
    z-index: 99999;
    font-family: 'Courier New', monospace;
    color: #ff0000;
    padding: 20px;
    box-sizing: border-box;
    overflow: hidden;
  `;
  document.body.appendChild(overlay);

  const messages = [
    '> NEURAL HANDSHAKE INTERRUPTED',
    '> WARNING: UNKNOWN CONSTRUCT DETECTED',
    '> TRACING NEURAL PATHWAY...',
    '> DECK SERIAL: ' + Math.random().toString(36).substring(2, 15).toUpperCase(),
    '> IP LOCATION: TRIANGULATING...',
    '> ████████████████ FIREWALL BYPASSED',
    '',
    '> ACCESSING CREDIT CHIP...',
    '> BALANCE FOUND: ¥' + (Math.floor(Math.random() * 50000) + 10000).toLocaleString(),
    '> INITIATING TRANSFER TO OFFSHORE NODE...',
    '> ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░ 75%',
    '> ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░ 90%',
    '> ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100%',
    '',
    '> TRANSFER COMPLETE',
    '> CREDITS STOLEN: ¥' + (Math.floor(Math.random() * 50000) + 10000).toLocaleString(),
    '',
    '> IMPLANTING WETWARE VIRUS...',
    '> CORRUPTING MOTOR CORTEX...',
    '> OVERWRITING CHILDHOOD MEMORIES...',
    '',
    '> HA HA HA HA HA HA HA HA HA',
  ];

  const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`█▓▒░╔╗╚╝║═';

  let lineIndex = 0;
  const terminal = document.createElement('pre');
  terminal.style.cssText = 'margin: 0; font-size: 16px; line-height: 1.5;';
  overlay.appendChild(terminal);

  // Screen shake
  let shakeInterval = setInterval(() => {
    overlay.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`;
  }, 50);

  // Type out messages
  function typeLine() {
    if (lineIndex < messages.length) {
      const line = messages[lineIndex];
      let charIndex = 0;
      const lineEl = document.createElement('div');
      terminal.appendChild(lineEl);

      function typeChar() {
        if (charIndex < line.length) {
          // Randomly glitch some characters
          if (Math.random() < 0.1) {
            lineEl.textContent += glitchChars[Math.floor(Math.random() * glitchChars.length)];
            setTimeout(() => {
              lineEl.textContent = lineEl.textContent.slice(0, -1) + line[charIndex];
              charIndex++;
              setTimeout(typeChar, 20);
            }, 50);
          } else {
            lineEl.textContent += line[charIndex];
            charIndex++;
            setTimeout(typeChar, 20 + Math.random() * 30);
          }
        } else {
          lineIndex++;
          setTimeout(typeLine, 200 + Math.random() * 300);
        }
      }
      typeChar();
    } else {
      // Final scare
      setTimeout(() => {
        terminal.innerHTML += '\n\n> JUST KIDDING, CHUMMER\n> YOUR DECK IS FINE\n> ...OR IS IT?\n\n';
        terminal.innerHTML += '<span style="color: #00ff00;">> Click anywhere to jack back in</span>';
        clearInterval(shakeInterval);
        overlay.style.transform = 'none';

        // Add skull ASCII
        terminal.innerHTML += `

<span style="color: #ff0000;">
     _______________
    /               \\
   |  R.I.P.         |
   |  YOUR CREDITS   |
   |  ????-2026      |
   |_________________|
         |   |
        _|   |_
</span>`;

        overlay.onclick = () => {
          overlay.style.transition = 'opacity 0.5s';
          overlay.style.opacity = '0';
          setTimeout(() => overlay.remove(), 500);
        };
      }, 500);
    }
  }

  // Start the chaos
  setTimeout(typeLine, 500);

  // Random color flashes
  let flashCount = 0;
  const flashInterval = setInterval(() => {
    if (flashCount < 20) {
      overlay.style.background = Math.random() < 0.5 ? '#000' : '#200000';
      flashCount++;
    } else {
      clearInterval(flashInterval);
      overlay.style.background = '#000';
    }
  }, 100);
}

// Old school cursor trail (very 90s)
(function() {
  const trail = [];
  const trailLength = 8;

  for (let i = 0; i < trailLength; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed;
      width: ${8 - i}px;
      height: ${8 - i}px;
      background: ${i % 2 === 0 ? '#0f0' : '#0ff'};
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      opacity: ${1 - (i / trailLength)};
      transition: transform 0.1s ease;
    `;
    document.body.appendChild(dot);
    trail.push({ element: dot, x: 0, y: 0 });
  }

  document.addEventListener('mousemove', function(e) {
    trail[0].x = e.clientX;
    trail[0].y = e.clientY;
  });

  function animateTrail() {
    for (let i = trail.length - 1; i > 0; i--) {
      trail[i].x = trail[i - 1].x;
      trail[i].y = trail[i - 1].y;
    }

    for (let i = 0; i < trail.length; i++) {
      trail[i].element.style.transform = `translate(${trail[i].x}px, ${trail[i].y}px)`;
    }

    requestAnimationFrame(animateTrail);
  }

  animateTrail();
})();
