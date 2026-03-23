/* ============================================================
   CmdCenter Marketing — script.js
   Scroll reveals, nav state, mobile menu, image-to-ASCII art,
   per-orb rain, interactive mini-tour, workflow glow, step
   cascade, creation lab animations
   ============================================================ */

(function () {
  'use strict';

  // --- Respect reduced motion ---
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Scroll reveal with IntersectionObserver ---
  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealElements.forEach(function (el) { el.classList.add('visible'); });
  }

  // --- Nav scroll state ---
  var nav = document.getElementById('nav');
  var ticking = false;

  function updateNav() {
    var scrollY = window.scrollY;
    if (scrollY > 32) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        requestAnimationFrame(updateNav);
        ticking = true;
      }
    },
    { passive: true }
  );

  // --- Mobile menu toggle ---
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      var isOpen = navLinks.classList.contains('open');
      var spans = navToggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    navLinks.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        var spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = 80;
        var top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // ============================================================
  // 01: Per-Orb ASCII Text Overlay on Hover (CSS-only, no JS needed)
  // ============================================================
  // The orb text overlay is now handled purely via CSS:
  // .orb-text-overlay with :hover transition on .mesh-orb

  // ============================================================
  // 02: Interactive Mini-Tour for Hero Mockup
  // ============================================================
  var mockupBody = document.getElementById('mockupBody');
  if (mockupBody) {
    var tourStops = ['dashboard', 'design', 'agent', 'workflows', 'creation'];
    var tourIndex = 0;
    var tourInterval = null;
    var tourUserTakenOver = false;

    function setActivePanel(name) {
      var navItems = mockupBody.querySelectorAll('.mockup-nav-item');
      var panels = mockupBody.querySelectorAll('.mockup-panel');

      navItems.forEach(function (item) {
        if (item.getAttribute('data-tour') === name) {
          item.classList.add('mockup-nav-active');
        } else {
          item.classList.remove('mockup-nav-active');
        }
      });

      panels.forEach(function (panel) {
        if (panel.getAttribute('data-panel') === name) {
          panel.classList.add('mockup-panel-active');
          panel.style.animation = 'none';
          panel.offsetHeight; // reflow
          panel.style.animation = '';
        } else {
          panel.classList.remove('mockup-panel-active');
        }
      });
    }

    var tourDurations = { dashboard: 5000, design: 14000, agent: 18000, workflows: 10000, creation: 8000 };

    function startTour() {
      if (tourInterval || tourUserTakenOver) return;
      function advanceTour() {
        if (tourUserTakenOver) return;
        tourIndex = (tourIndex + 1) % tourStops.length;
        setActivePanel(tourStops[tourIndex]);
        var duration = tourDurations[tourStops[tourIndex]] || 8000;
        tourInterval = setTimeout(advanceTour, duration);
      }
      var duration = tourDurations[tourStops[tourIndex]] || 8000;
      tourInterval = setTimeout(advanceTour, duration);
    }

    function stopTour() {
      if (tourInterval) {
        clearTimeout(tourInterval);
        tourInterval = null;
      }
    }

    // Click on sidebar items
    var sidebarItems = mockupBody.querySelectorAll('.mockup-nav-item');
    sidebarItems.forEach(function (item) {
      item.addEventListener('click', function () {
        tourUserTakenOver = true;
        stopTour();
        var target = item.getAttribute('data-tour');
        setActivePanel(target);
      });
      item.addEventListener('mouseenter', function () {
        tourUserTakenOver = true;
        stopTour();
        var target = item.getAttribute('data-tour');
        setActivePanel(target);
      });
    });

    // Auto-start tour when mockup enters viewport
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      var mockupObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            startTour();
          } else {
            stopTour();
            tourUserTakenOver = false;
          }
        });
      }, { threshold: 0.3 });
      mockupObserver.observe(mockupBody);
    }
  }

  // ============================================================
  // Image-to-ASCII Art: Now uses CSS dot-matrix mask technique
  // (see styles.css .dot-portrait, .ascii-portrait-wrap)
  // Canvas-based system removed — CSS is more performant and
  // produces a better visual result.
  // ============================================================

  // ============================================================
  // 14: ASCII Art Canvas System (CTA background only)
  // ============================================================
  if (!prefersReducedMotion) {

    var ASCII_ARTS = {
      atmosphere: [
        '. . . . . . . . . . . . . . . . . . . .',
        ' . * . . . . . + . . . . * . . . . + . ',
        '. . . . * . . . . . . . . . . . * . . .',
        ' . . . . . . . . . * . . . . . . . . . ',
        '. . + . . . . . . . . . . + . . . . . .',
        ' . . . . . * . . . . . . . . . * . . . ',
        '. . . . . . . . + . . . . . . . . . + .',
        ' . . * . . . . . . . * . . . . . . . . ',
        '. . . . . . . . . . . . . . * . . . . .',
        ' . . . . + . . . . . . + . . . . . . . ',
        '. . . . . . . * . . . . . . . . * . . .',
        ' . + . . . . . . . . . . . . . . . + . ',
        '. . . . . . . . . * . . . . . . . . . .',
        ' . . . * . . . . . . . * . . . . . . . ',
        '. . . . . . + . . . . . . . + . . . . .',
      ],
    };

    function initAsciiCanvas(canvas) {
      var artType = canvas.getAttribute('data-art');
      var artDef = ASCII_ARTS[artType];
      if (!artDef) return;

      var ctx = canvas.getContext('2d');
      var mouseX = -1000, mouseY = -1000;
      var animId = null;
      var isVisible = false;

      var brandColors = ['#8b5cf6', '#3b82f6', '#ec4899', '#10b981', '#f97316', '#14b8a6'];
      var baseColor = '#38384e';
      var glowRadius = 80;
      var charSize = 11;
      var lineHeight = 14;

      var grid = [];
      var maxCols = 0;
      artDef.forEach(function (line) {
        var row = line.split('');
        if (row.length > maxCols) maxCols = row.length;
        grid.push(row);
      });

      function resize() {
        var rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
      }

      function render() {
        if (!isVisible) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = charSize + 'px monospace';
        ctx.textBaseline = 'top';

        var totalW = maxCols * (charSize * 0.6);
        var totalH = grid.length * lineHeight;
        var offsetX = (canvas.width - totalW) / 2;
        var offsetY = (canvas.height - totalH) / 2;

        for (var r = 0; r < grid.length; r++) {
          for (var c = 0; c < grid[r].length; c++) {
            var ch = grid[r][c];
            if (ch === ' ') continue;

            var x = offsetX + c * (charSize * 0.6);
            var y = offsetY + r * lineHeight;

            var dx = mouseX - x;
            var dy = mouseY - y;
            var dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < glowRadius) {
              var intensity = 1 - (dist / glowRadius);
              var colorIdx = (r + c) % brandColors.length;
              ctx.fillStyle = brandColors[colorIdx];
              ctx.globalAlpha = 0.4 + intensity * 0.6;
              var sizeBoost = intensity * 3;
              ctx.font = (charSize + sizeBoost) + 'px monospace';
              ctx.fillText(ch, x, y);
              ctx.font = charSize + 'px monospace';
            } else {
              ctx.fillStyle = baseColor;
              ctx.globalAlpha = 0.5 + Math.sin(Date.now() / 2000 + r * 0.3 + c * 0.2) * 0.15;
              ctx.fillText(ch, x, y);
            }
          }
        }
        ctx.globalAlpha = 1;
        animId = requestAnimationFrame(render);
      }

      function onMouseMove(e) {
        var rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
      }

      function onMouseLeave() {
        mouseX = -1000;
        mouseY = -1000;
      }

      canvas.addEventListener('mousemove', onMouseMove);
      canvas.addEventListener('mouseleave', onMouseLeave);

      if ('IntersectionObserver' in window) {
        var canvasObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              isVisible = true;
              resize();
              render();
            } else {
              isVisible = false;
              if (animId) cancelAnimationFrame(animId);
            }
          });
        }, { threshold: 0.1 });
        canvasObserver.observe(canvas);
      } else {
        isVisible = true;
        resize();
        render();
      }

      window.addEventListener('resize', function () {
        resize();
      });
    }

    // Init CTA background ASCII canvas only
    document.querySelectorAll('.ascii-art-canvas').forEach(function (canvas) {
      initAsciiCanvas(canvas);
    });
  }

  // ============================================================
  // 08: Workflow Step Glow Cycling
  // ============================================================
  if (!prefersReducedMotion) {
    var workflowSteps = document.getElementById('workflowSteps');
    if (workflowSteps) {
      var wfNodes = workflowSteps.querySelectorAll('.fv-wf-node');
      var wfIndex = 0;
      var wfInterval = null;

      function setWfGlow(idx) {
        wfNodes.forEach(function (node, i) {
          if (i === idx) {
            node.classList.add('wf-glow');
            var color = node.getAttribute('data-wf-color');
            if (color) node.style.boxShadow = '0 0 20px ' + color + ', 0 4px 16px ' + color;
          } else {
            node.classList.remove('wf-glow');
            node.style.boxShadow = '';
          }
        });
      }

      function cycleWfGlow() {
        setWfGlow(wfIndex);
        wfIndex = (wfIndex + 1) % wfNodes.length;
      }

      if ('IntersectionObserver' in window) {
        var wfObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              if (!wfInterval) {
                cycleWfGlow();
                wfInterval = setInterval(cycleWfGlow, 1500);
              }
            } else {
              if (wfInterval) {
                clearInterval(wfInterval);
                wfInterval = null;
                wfNodes.forEach(function (n) {
                  n.classList.remove('wf-glow');
                  n.style.boxShadow = '';
                });
              }
            }
          });
        }, { threshold: 0.3 });
        wfObserver.observe(workflowSteps);
      }
    }
  }

  // ============================================================
  // 09: Creation Lab Card Animate-In
  // ============================================================
  var creationGrid = document.getElementById('creationGrid');
  if (creationGrid && !prefersReducedMotion) {
    var creationItems = creationGrid.querySelectorAll('.fv-creation-animate');
    var creationAnimated = false;

    if ('IntersectionObserver' in window) {
      var creationObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !creationAnimated) {
            creationAnimated = true;
            creationItems.forEach(function (item, i) {
              setTimeout(function () {
                item.classList.add('fv-animate-in');
              }, i * 200);
            });
            creationObserver.unobserve(creationGrid);
          }
        });
      }, { threshold: 0.2 });
      creationObserver.observe(creationGrid);
    } else {
      creationItems.forEach(function (item) { item.classList.add('fv-animate-in'); });
    }
  } else if (creationGrid) {
    // Reduced motion: show all immediately
    creationGrid.querySelectorAll('.fv-creation-animate').forEach(function (item) {
      item.classList.add('fv-animate-in');
    });
  }

  // ============================================================
  // 11: How It Works — Auto-Hover Cascade (Fix 9: 3s timing)
  // ============================================================
  if (!prefersReducedMotion) {
    var stepsGrid = document.getElementById('stepsGrid');
    if (stepsGrid) {
      var stepCards = stepsGrid.querySelectorAll('.step-card');
      var stepCascadeStarted = false;
      var stepCascadeTimeout = null;
      var stepUserHovered = false;

      function clearStepActive() {
        stepCards.forEach(function (card) { card.classList.remove('step-active'); });
      }

      function runStepCascade() {
        if (stepUserHovered) return;
        stepCascadeStarted = true;

        // First card
        clearStepActive();
        stepCards[0].classList.add('step-active');

        stepCascadeTimeout = setTimeout(function () {
          if (stepUserHovered) return;
          clearStepActive();
          stepCards[1].classList.add('step-active');

          stepCascadeTimeout = setTimeout(function () {
            if (stepUserHovered) return;
            clearStepActive();
            stepCards[2].classList.add('step-active');
            // Third stays active
          }, 3000);
        }, 3000);
      }

      // Manual hover takes over
      stepCards.forEach(function (card) {
        card.addEventListener('mouseenter', function () {
          stepUserHovered = true;
          if (stepCascadeTimeout) clearTimeout(stepCascadeTimeout);
          clearStepActive();
          card.classList.add('step-active');
        });
        card.addEventListener('mouseleave', function () {
          card.classList.remove('step-active');
        });
      });

      if ('IntersectionObserver' in window) {
        var stepObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !stepCascadeStarted) {
              runStepCascade();
              stepObserver.unobserve(stepsGrid);
            }
          });
        }, { threshold: 0.3 });
        stepObserver.observe(stepsGrid);
      }
    }
  }
})();

// --- Email form handler ---
function handleEmailSubmit(e) {
  e.preventDefault();
  var form = e.target;
  var input = form.querySelector('.email-input');
  var button = form.querySelector('.email-submit');
  var email = input.value;

  if (!email) return;

  var originalText = button.textContent;

  button.textContent = 'Added!';
  button.style.background = 'linear-gradient(135deg, #10b981, #14b8a6)';
  input.value = '';

  setTimeout(function () {
    button.textContent = originalText;
    button.style.background = '';
  }, 3000);
}

// ============================================================
// B: Mockup Panel Animations — rich looping content per panel
// ============================================================
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Utility: animate counter from 0 to target ---
  function animateCounter(el, duration) {
    if (reducedMotion) { el.textContent = el.getAttribute('data-target'); return; }
    var target = parseInt(el.getAttribute('data-target'), 10);
    var start = 0;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      el.textContent = Math.round(progress * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // --- Utility: stagger fade-in elements ---
  function staggerIn(panel) {
    var items = panel.querySelectorAll('.mp-stagger');
    items.forEach(function (item) {
      item.classList.remove('mp-visible');
    });
    items.forEach(function (item) {
      var delay = parseInt(item.getAttribute('data-delay') || '0', 10);
      if (reducedMotion) {
        item.classList.add('mp-visible');
      } else {
        setTimeout(function () { item.classList.add('mp-visible'); }, delay);
      }
    });
  }

  // =========================================
  // B.1: Dashboard Panel
  // =========================================
  function initDashboard(panel) {
    staggerIn(panel);

    // Animate progress bar
    var fill = panel.querySelector('.mp-progress-fill');
    if (fill) {
      fill.style.width = '0%';
      setTimeout(function () {
        fill.style.width = fill.getAttribute('data-target') + '%';
      }, 200);
    }

    // Animate counters
    var counters = panel.querySelectorAll('.mp-counter');
    counters.forEach(function (c) {
      c.textContent = '0';
      setTimeout(function () { animateCounter(c, 1000); }, 300);
    });
  }

  // =========================================
  // B.2: Design Panel
  // =========================================
  var designTimers = [];
  function clearDesignTimers() {
    designTimers.forEach(function (t) { clearTimeout(t); });
    designTimers = [];
  }

  function initDesign(panel) {
    clearDesignTimers();
    var preview = panel.querySelector('.mp-design-preview');
    var typed = panel.querySelector('#mpDesignTyped');
    var cursor = panel.querySelector('#mpDesignCursor');
    if (!preview || !typed || !cursor) return;

    var message = 'Design an agency landing page with dark theme and coral accents...';
    preview.classList.remove('mp-visible');
    typed.textContent = '';
    cursor.style.display = 'inline';

    // Phase 1: cursor blinks for 1s, then type message
    var charIdx = 0;
    function typeChar() {
      if (charIdx < message.length) {
        typed.textContent += message[charIdx];
        charIdx++;
        var t = setTimeout(typeChar, 40);
        designTimers.push(t);
      } else {
        // Phase 2: show design preview
        var t2 = setTimeout(function () {
          preview.classList.add('mp-visible');
        }, 300);
        designTimers.push(t2);
      }
    }

    var startTyping = setTimeout(function () {
      typeChar();
    }, 800);
    designTimers.push(startTyping);
  }

  // =========================================
  // B.3: Agent Panel
  // =========================================
  var agentTimers = [];
  var agentConversation = [
    { role: 'user', text: 'How is the Agency project going?' },
    { role: 'agent', text: 'The Agency project is 72% complete with 12 active tasks. 3 tasks shipped today, 2 in review. The design sprint is on track for Friday delivery.' },
    { role: 'user', text: 'Generate a Research Report for Project Alpha' },
    { role: 'agent', text: 'Added task to your Pipeline, check progress there or you will be notified when the report is ready.' },
    { role: 'user', text: 'Once a month pull Meta ads from my competition, rewrite successful ads in the AGENCY voice, and post them to all Meta channels.' },
    { role: 'agent', text: 'Your Workflow is being built and will be ready for your approval in 90 seconds.' }
  ];

  function clearAgentTimers() {
    agentTimers.forEach(function (t) { clearTimeout(t); });
    agentTimers = [];
  }

  function initAgent(panel) {
    clearAgentTimers();
    var container = panel.querySelector('#mpAgentMessages');
    if (!container) return;
    container.innerHTML = '';

    var msgIdx = 0;
    var totalDelay = 0;

    function scheduleMessage() {
      if (msgIdx >= agentConversation.length) {
        // Restart loop after 2.5s pause
        var restartT = setTimeout(function () { initAgent(panel); }, 2500);
        agentTimers.push(restartT);
        return;
      }

      var msg = agentConversation[msgIdx];
      var div = document.createElement('div');
      div.className = 'mp-agent-msg ' + (msg.role === 'user' ? 'mp-agent-msg-user' : 'mp-agent-msg-agent');
      container.appendChild(div);

      var charI = 0;
      var speed = msg.role === 'user' ? 25 : 12;

      function typeAgentChar() {
        if (charI < msg.text.length) {
          div.textContent += msg.text[charI];
          charI++;
          container.scrollTop = container.scrollHeight;
          var ct = setTimeout(typeAgentChar, speed);
          agentTimers.push(ct);
        } else {
          // Show message
          div.classList.add('mp-visible');
          // Next message after a short pause
          msgIdx++;
          var nextT = setTimeout(scheduleMessage, 400);
          agentTimers.push(nextT);
        }
      }

      // Slide in then start typing
      var showT = setTimeout(function () {
        div.classList.add('mp-visible');
        var startT = setTimeout(typeAgentChar, 100);
        agentTimers.push(startT);
      }, 200);
      agentTimers.push(showT);
    }

    if (reducedMotion) {
      // Just show all messages immediately
      agentConversation.forEach(function (msg) {
        var div = document.createElement('div');
        div.className = 'mp-agent-msg mp-visible ' + (msg.role === 'user' ? 'mp-agent-msg-user' : 'mp-agent-msg-agent');
        div.textContent = msg.text;
        container.appendChild(div);
      });
    } else {
      scheduleMessage();
    }
  }

  // =========================================
  // B.4: Workflows Panel
  // =========================================
  var wfGlowInterval = null;

  function initWorkflows(panel) {
    if (wfGlowInterval) { clearInterval(wfGlowInterval); wfGlowInterval = null; }
    var nodes = panel.querySelectorAll('.mp-wf-node');
    if (!nodes.length) return;

    var idx = 0;
    function setGlow() {
      nodes.forEach(function (n, i) {
        if (i === idx) {
          n.classList.add('mp-wf-glow');
        } else {
          n.classList.remove('mp-wf-glow');
        }
      });
      idx = (idx + 1) % nodes.length;
    }

    setGlow();
    if (!reducedMotion) {
      wfGlowInterval = setInterval(setGlow, 1500);
    }
  }

  function stopWorkflows() {
    if (wfGlowInterval) { clearInterval(wfGlowInterval); wfGlowInterval = null; }
  }

  // =========================================
  // B.5: Creation Lab Panel
  // =========================================
  function initCreation(panel) {
    staggerIn(panel);
  }

  // =========================================
  // Panel Switch Observer
  // =========================================
  var mockupMain = document.querySelector('.mockup-main');
  if (mockupMain) {
    // Map panel names to init functions
    var panelInits = {
      dashboard: initDashboard,
      design: initDesign,
      agent: initAgent,
      workflows: initWorkflows,
      creation: initCreation
    };

    function onPanelActivate(panelName) {
      // Stop persistent animations from other panels
      if (panelName !== 'workflows') stopWorkflows();
      if (panelName !== 'design') clearDesignTimers();
      if (panelName !== 'agent') clearAgentTimers();

      var activePanel = mockupMain.querySelector('.mockup-panel[data-panel="' + panelName + '"]');
      if (activePanel && panelInits[panelName]) {
        panelInits[panelName](activePanel);
      }
    }

    // Use MutationObserver to detect panel switches
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          var target = mutation.target;
          if (target.classList.contains('mockup-panel') && target.classList.contains('mockup-panel-active')) {
            var name = target.getAttribute('data-panel');
            if (name) onPanelActivate(name);
          }
        }
      });
    });

    // Observe all panels for class changes
    mockupMain.querySelectorAll('.mockup-panel').forEach(function (panel) {
      observer.observe(panel, { attributes: true, attributeFilter: ['class'] });
    });

    // Init the default active panel (dashboard)
    var activeOnLoad = mockupMain.querySelector('.mockup-panel-active');
    if (activeOnLoad) {
      var activeName = activeOnLoad.getAttribute('data-panel');
      if (activeName) onPanelActivate(activeName);
    }
  }
})();

/* ============================================================
   ASCII Rain Effect — Matrix-style falling characters on orb hover
   Renders dark characters that "cut through" the bright orb glow.
   Uses a shared canvas per section (hero + CTA), positioned outside
   the blurred orb elements. Proximity detection adds .orb-hover class.
   ============================================================ */
(function () {
  'use strict';

  // Bail on reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // --- Config ---
  var CHARS = '0 1 { } < / > ; = + - * & # [ ] | ~'.split(' ');
  var COL_WIDTH = 8;             // px between columns (denser)
  var FONT_SIZE = 13;           // px
  var FONT = FONT_SIZE + 'px "GeistMono", "Geist Mono", monospace';
  var MIN_SPEED = 60;           // px/s
  var MAX_SPEED = 180;          // px/s
  var PROXIMITY_PX = 250;       // hover activation radius
  var BLUR_EXPAND = 140;        // how much the visual blur expands beyond DOM rect
  var FADE_MS = 300;            // fade in/out duration
  var MIN_ALPHA = 0.30;         // darkest character opacity
  var MAX_ALPHA = 0.60;         // lightest character opacity

  // --- Gather sections ---
  var sections = [];

  function initSection(gradientSel, sectionSel) {
    var gradientEl = document.querySelector(gradientSel);
    if (!gradientEl) return;
    var canvas = gradientEl.querySelector('.ascii-rain-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var sectionEl = document.querySelector(sectionSel) || gradientEl.parentElement;
    var orbs = gradientEl.querySelectorAll('.mesh-orb');
    if (!orbs.length) return;

    var orbData = [];
    for (var i = 0; i < orbs.length; i++) {
      orbData.push({
        el: orbs[i],
        hovered: false,
        opacity: 0,       // current fade opacity 0-1
        columns: null      // lazily created
      });
    }

    sections.push({
      canvas: canvas,
      ctx: ctx,
      sectionEl: sectionEl,
      gradientEl: gradientEl,
      orbs: orbData,
      anyHovered: false
    });
  }

  initSection('.hero-gradient-mesh', '.hero');
  initSection('.final-cta-gradient', '.final-cta');

  if (!sections.length) return;

  // --- Helpers ---
  function randRange(min, max) {
    return min + Math.random() * (max - min);
  }

  function randChar() {
    return CHARS[Math.floor(Math.random() * CHARS.length)];
  }

  function getOrbVisualRect(orb, sectionRect) {
    var r = orb.el.getBoundingClientRect();
    // Expand by blur radius to cover the visual glow area
    return {
      x: r.left - BLUR_EXPAND - sectionRect.left,
      y: r.top - BLUR_EXPAND - sectionRect.top,
      w: r.width + BLUR_EXPAND * 2,
      h: r.height + BLUR_EXPAND * 2
    };
  }

  function createColumns(rect) {
    var cols = [];
    var numCols = Math.ceil(rect.w / COL_WIDTH);
    for (var c = 0; c < numCols; c++) {
      var x = rect.x + c * COL_WIDTH + COL_WIDTH / 2;
      cols.push({
        x: x,
        y: rect.y - randRange(0, rect.h * 0.8), // stagger start above top
        speed: randRange(MIN_SPEED, MAX_SPEED),
        char: randChar(),
        alpha: randRange(MIN_ALPHA, MAX_ALPHA),
        rect: rect  // reference to visual rect for respawn
      });
    }
    return cols;
  }

  // --- Proximity detection (mousemove on document) ---
  function getOrbCenter(orbEl) {
    var r = orbEl.getBoundingClientRect();
    return {
      x: r.left + r.width / 2,
      y: r.top + r.height / 2
    };
  }

  document.addEventListener('mousemove', function (e) {
    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s];
      var hadAny = sec.anyHovered;
      sec.anyHovered = false;

      for (var o = 0; o < sec.orbs.length; o++) {
        var orb = sec.orbs[o];
        var center = getOrbCenter(orb.el);
        var dx = e.clientX - center.x;
        var dy = e.clientY - center.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var wasHovered = orb.hovered;
        orb.hovered = dist < PROXIMITY_PX;

        if (orb.hovered) {
          sec.anyHovered = true;
          if (!wasHovered) {
            orb.el.classList.add('orb-hover');
          }
        } else if (wasHovered) {
          orb.el.classList.remove('orb-hover');
        }
      }

      // Start animation loop if we just got a hovered orb
      if (sec.anyHovered && !hadAny) {
        requestRender();
      }
    }
  });

  // --- Resize handler — update canvas dimensions ---
  function resizeCanvases() {
    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s];
      var rect = sec.gradientEl.getBoundingClientRect();
      var dpr = window.devicePixelRatio || 1;
      sec.canvas.width = rect.width * dpr;
      sec.canvas.height = rect.height * dpr;
      sec.canvas.style.width = rect.width + 'px';
      sec.canvas.style.height = rect.height + 'px';
      sec.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Invalidate cached columns so they get recalculated
      for (var o = 0; o < sec.orbs.length; o++) {
        sec.orbs[o].columns = null;
      }
    }
  }

  resizeCanvases();
  window.addEventListener('resize', resizeCanvases);

  // --- Render loop ---
  var rafId = null;
  var lastTime = 0;

  function requestRender() {
    if (rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(renderLoop);
  }

  function renderLoop(now) {
    var dt = Math.min((now - lastTime) / 1000, 0.1); // cap at 100ms
    lastTime = now;

    var anyActive = false;

    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s];
      var sectionRect = sec.gradientEl.getBoundingClientRect();
      var hasVisibleOrbs = false;

      // Update opacity fade for each orb
      for (var o = 0; o < sec.orbs.length; o++) {
        var orb = sec.orbs[o];
        var fadeStep = dt / (FADE_MS / 1000);

        if (orb.hovered) {
          orb.opacity = Math.min(1, orb.opacity + fadeStep);
        } else {
          orb.opacity = Math.max(0, orb.opacity - fadeStep);
        }

        if (orb.opacity > 0) {
          hasVisibleOrbs = true;
          anyActive = true;
        }
      }

      // Clear canvas
      sec.ctx.clearRect(0, 0, sec.canvas.width, sec.canvas.height);

      if (!hasVisibleOrbs) continue;

      sec.ctx.font = FONT;
      sec.ctx.textAlign = 'center';
      sec.ctx.textBaseline = 'top';

      // Render each orb's rain columns
      for (var o2 = 0; o2 < sec.orbs.length; o2++) {
        var orb2 = sec.orbs[o2];
        if (orb2.opacity <= 0) continue;

        // Lazily create columns
        var vRect = getOrbVisualRect(orb2, sectionRect);
        if (!orb2.columns) {
          orb2.columns = createColumns(vRect);
        }

        // Clip to an ellipse matching the orb's visual glow area
        sec.ctx.save();
        sec.ctx.beginPath();
        sec.ctx.ellipse(
          vRect.x + vRect.w / 2,
          vRect.y + vRect.h / 2,
          vRect.w / 2,
          vRect.h / 2,
          0, 0, Math.PI * 2
        );
        sec.ctx.clip();

        // Draw and advance each column
        var cols = orb2.columns;
        for (var c = 0; c < cols.length; c++) {
          var col = cols[c];

          // Advance position
          col.y += col.speed * dt;

          // Respawn above if past bottom
          if (col.y > vRect.y + vRect.h) {
            col.y = vRect.y - randRange(FONT_SIZE, FONT_SIZE * 4);
            col.speed = randRange(MIN_SPEED, MAX_SPEED);
            col.char = randChar();
            col.alpha = randRange(MIN_ALPHA, MAX_ALPHA);
          }

          // Draw the character — dark to cut through bright glow
          var finalAlpha = col.alpha * orb2.opacity;
          sec.ctx.fillStyle = 'rgba(0,0,0,' + finalAlpha.toFixed(3) + ')';
          sec.ctx.fillText(col.char, col.x, col.y);

          // Draw a second fainter trailing character above
          var trailAlpha = finalAlpha * 0.4;
          sec.ctx.fillStyle = 'rgba(0,0,0,' + trailAlpha.toFixed(3) + ')';
          sec.ctx.fillText(randChar(), col.x, col.y - FONT_SIZE * 1.5);
        }

        sec.ctx.restore();
      }
    }

    if (anyActive) {
      rafId = requestAnimationFrame(renderLoop);
    } else {
      rafId = null;
    }
  }
})();
