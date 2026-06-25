/* Javascript Presentation Engine & Slide Interactives */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- PRESENTATION CONFIG & STATE ---
  let currentSlideIndex = 0;
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;
  
  const slideIndicator = document.getElementById('slide-indicator');
  const prevBtn = document.getElementById('prev-slide-btn');
  const nextBtn = document.getElementById('next-slide-btn');
  const progressBar = document.getElementById('slides-progress');
  const appContainer = document.getElementById('app-container');
  const toggleViewBtn = document.getElementById('toggle-view-btn');
  const fullscreenBtn = document.getElementById('fullscreen-btn');
  const notesContentBox = document.getElementById('notes-content-box');
  
  // Speaker script data embedded for offline instant access
  const speakerScript = [
    {
      slideTitle: "Slide 1: The Marvel of Jumping Spiders",
      cue: "Introductory Slide - Establish Tone",
      duration: "60s",
      text: [
        "Hello everyone. Today, we are going to dive into the micro-world of one of the most fascinating and charismatic groups of organisms on our planet: jumping spiders, formally known as the family <em>Salticidae</em>.",
        "When most people think of spiders, they picture creatures sitting passively in webs, waiting for prey to stumble in. Jumping spiders challenge this stereotype completely. They do not spin webs to catch food. Instead, they are active, visual, cursorial hunters.",
        "With over 6,000 described species, they make up about 13% of all spider species globally. They are found on every continent except Antarctica, surviving in deserts, rainforests, and even on the high slopes of Mount Everest.",
        "Today, we will explore what makes them so extraordinary, focusing on their spectacular courtship rituals, their surprisingly complex intelligence, their unique optical engineering, and the incredible scale of their physical size."
      ]
    },
    {
      slideTitle: "Slide 2: The Peacock Spider (Maratus)",
      cue: "Hover / Trigger Dance to Demonstrate Action",
      duration: "75s",
      text: [
        "Let’s begin our journey in Australia with the famous Peacock Spiders, belonging to the genus <em>Maratus</em>. These spiders are tiny—only about 4 to 5 millimeters in body length—but they carry a massive personality.",
        "Male peacock spiders perform one of the most complex, high-stakes courtship displays in the entire animal kingdom. The ritual is multi-modal, meaning it combines visual, motion, and vibratory elements.",
        "First, the male begins by drumming his abdomen against the leaf or twig, sending rhythmic, percussive vibrations through the ground. The female feels these signals through specialized hairs on her legs.",
        "Next, he raises his elongated third pair of legs, waving them like flags to grab her attention. Once she is watching, he raises his abdominal flaps, unfolding a brilliant, iridescent fan striped with electric blues, fiery oranges, and deep reds.",
        "But this isn't just a dance—it is a life-or-death audition. Female peacock spiders are highly selective. If a male's rhythm is off or his colors are dull, the female will reject him. In the world of peacock spiders, rejection doesn’t just mean going home empty-handed; it often means being hunted and consumed by the female. For the male, a perfect performance is literally a matter of survival."
      ]
    },
    {
      slideTitle: "Slide 3: Intelligence & Behavior",
      cue: "Step through Detour Steps 1 to 6 in Order",
      duration: "90s",
      text: [
        "It is easy to assume that small brains equal simple behaviors. However, jumping spiders—particularly those of the genus <em>Portia</em>—exhibit levels of cognitive flexibility that rival many birds and mammals.",
        "<em>Portia</em> spiders specialize in hunting other spiders. To do this, they use complex, planned detours. When a <em>Portia</em> spots a prey spider in a web, it doesn't run straight forward. It scans the environment, maps out a path, and often takes a circuitous route.",
        "This route might take it up a branch, away from the prey, and completely out of sight. To achieve this, the spider must possess 'object permanence'—the cognitive understanding that the prey still exists even when it cannot be seen. The spider holds a spatial map of the environment in its tiny brain as it navigates.",
        "<em>Portia</em> also engages in aggressive mimicry. If it hunts a web-building spider, it will pluck the web's threads to mimic a trapped insect or a gentle breeze, drawing the resident spider close before pouncing. They learn through trial and error, modifying their plucking rhythm until they find the exact frequency that deceives their target. They demonstrate that a brain the size of a pinhead can still support planning, problem-solving, and abstract spatial memory."
      ]
    },
    {
      slideTitle: "Slide 4: Comparative Intelligence",
      cue: "Click tabs to compare Portia's cognition to other species",
      duration: "60s",
      text: [
        "While we often think of spiders as acting on simple instinct, jumping spiders—particularly the genus <em>Portia</em>—demonstrate cognitive abilities that match much larger animals.",
        "In terms of problem-solving, their spatial detour planning matches the route planning of highly intelligent birds like crows and ravens.",
        "They also possess 'object permanence'—the ability to keep a mental map of objects they can no longer see. This is a milestone of cognitive development that we see in mammalian minds, like cats and dogs.",
        "Furthermore, they far outperform standard insect intelligence. While bees and ants are collectively smart, they rely on rigid, pre-programmed instinct scripts. Portia adapts its strategies through individual trial and error.",
        "They also outwit other web-building spiders, which operate on rigid mechanical reflexes, by mimicking environmental vibrations and adjusting their plucking signals based on the response of the target.",
        "They prove that high-level intelligence and flexible problem-solving are not exclusive to vertebrates."
      ]
    },
    {
      slideTitle: "Slide 5: Unique Eye Anatomy",
      cue: "Vary Distance Slider and Toggle Red Light",
      duration: "90s",
      text: [
        "To execute these complex plans and hunt active prey, jumping spiders require world-class vision. They have eight eyes in total, but their visual power is dominated by the two large front eyes, known as the anterior median or principal eyes.",
        "These principal eyes are built like miniature telephoto lenses. Because their outer lens is fixed, they cannot adjust focus by changing the lens shape. Instead, they have long, tubular eye structures extending deep into their heads. At the back of these tubes lie specialized, staircase-shaped retinas containing four separate layers of photoreceptors.",
        "Most visual animals judge depth using binocular cues—comparing images from two eyes. Jumping spiders can calculate distance using a single eye through a phenomenon called 'depth-from-defocus.'",
        "Because of chromatic aberration, different colors of light focus at different depths. In a jumping spider's eye, green light focuses sharply on the deepest retina layer, Layer 1. However, it falls out of focus, appearing blurred, on Layer 2. By comparing the sharp image on Layer 1 with the blurred image on Layer 2, the spider's brain instantly calculates the exact distance to the target.",
        "If you put these spiders in pure red light, this green defocus mechanism is disrupted, and they will consistently jump short of their prey, proving how vital this optical depth calculation is."
      ]
    },
    {
      slideTitle: "Slide 6: Transparent Spider Eye Movement",
      cue: "Play Local video of Transparent spider hatchling",
      duration: "60s",
      text: [
        "Now, let's look at real visual evidence of these telephoto eyes in action. In this video, we are looking at a close-up of a transparent jumping spider hatchling.",
        "Because its head capsule is see-through, we can see directly inside its cephalothorax. The two dark, long shapes you see moving are the actual eye tubes of the principal eyes.",
        "Observe how these tubes swing and rotate. Since the outer corneal lenses are fused to the spider's shell and cannot move, the spider scans its environment by moving the retinas at the base of these tubes.",
        "This unique ocular movement allows them to track targets and inspect details without ever moving their heads, operating like dynamic internal cameras."
      ]
    },
    {
      slideTitle: "Slide 7: Physical Scale",
      cue: "Click Back / Next Size to step through spider sizes",
      duration: "60s",
      text: [
        "Now, let's talk about size. The family <em>Salticidae</em> exhibits an astonishing range of scale.",
        "On the smallest end of the spectrum, we have spiders from the genus <em>Neon</em>. These spiders measure a mere 1 to 2 millimeters in body length—comparable to a grain of sand or rice. They live under leaf litter, hunting microscopic insects, virtually invisible to the naked human eye.",
        "On the other extreme, we find the giant jumping spider, <em>Hyllus giganteus</em>, native to Southeast Asia. These massive jumping spiders can reach body lengths of 25 millimeters—about an inch—with a substantial, heavy-bodied build. If we include North American species like the Regal Jumping Spider, <em>Phidippus regius</em>, we see spiders that grow to 20 millimeters, easily sitting across a human finger.",
        "When measuring jumping spiders, biologists always use body length rather than leg span because their legs are compact and muscular, optimized for explosive leaps rather than web hanging. These spiders can jump up to 50 times their body length. For a human, that would be equivalent to jumping the length of a football field in a single bound."
      ]
    },
    {
      slideTitle: "Slide 8: Conclusion",
      cue: "Final Summary - Q&A Prep",
      duration: "45s",
      text: [
        "In conclusion, jumping spiders represent an evolutionary masterpiece of scale, sensory engineering, and behavior.",
        "They prove that high-level intelligence and acute perception do not require a massive body or a heavy brain. Their telephoto eyes inspire engineers developing miniature camera lenses and micro-optical sensors, while their hydraulic jumping legs inspire advanced soft robotics.",
        "Beyond their scientific utility, they are vital pest controllers in our gardens and homes, and their expressive, curious faces make them excellent ambassadors for the arachnid world.",
        "The next time you see a tiny spider looking up at you, remember: you are looking at one of nature's most sophisticated hunting strategists. Thank you."
      ]
    }
  ];

  // --- INITIALIZE PRESENTER NOTES SIDEBAR ---
  function initPresenterNotes() {
    notesContentBox.innerHTML = '';
    speakerScript.forEach((scriptItem, idx) => {
      const section = document.createElement('div');
      section.className = `script-section`;
      section.id = `notes-section-${idx}`;
      
      const title = document.createElement('h4');
      title.innerText = scriptItem.slideTitle;
      
      const cue = document.createElement('div');
      cue.className = 'cue-item';
      cue.innerText = `Visual Cue: ${scriptItem.cue}`;
      
      section.appendChild(title);
      section.appendChild(cue);
      
      scriptItem.text.forEach(para => {
        const blockquote = document.createElement('blockquote');
        blockquote.innerHTML = para;
        section.appendChild(blockquote);
      });
      
      const duration = document.createElement('div');
      duration.className = 'duration-lbl';
      duration.innerText = `Est. Duration: ${scriptItem.duration}`;
      section.appendChild(duration);
      
      notesContentBox.appendChild(section);
    });
  }

  // --- PRESENTATION NAVIGATION ENGINE ---
  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    
    // Deactivate current slide
    slides[currentSlideIndex].classList.remove('active-slide');
    
    // Update index
    currentSlideIndex = index;
    
    // Activate new slide
    slides[currentSlideIndex].classList.add('active-slide');
    
    // Update Progress UI
    const progressPercent = ((currentSlideIndex + 1) / totalSlides) * 100;
    progressBar.style.width = `${progressPercent}%`;
    
    slideIndicator.innerText = `Slide ${currentSlideIndex + 1} of ${totalSlides}`;
    
    // Update buttons disabled state
    prevBtn.disabled = currentSlideIndex === 0;
    nextBtn.disabled = currentSlideIndex === totalSlides - 1;
    
    // Pause all slide videos
    document.querySelectorAll('.slide-video').forEach(video => {
      video.pause();
    });

    // Sync Presenter Notes scroll & highlight
    document.querySelectorAll('.script-section').forEach((sec, idx) => {
      if (idx === currentSlideIndex) {
        sec.classList.add('active-notes');
        sec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        sec.classList.remove('active-notes');
      }
    });

    // Auto-play active video if present
    const activeVideo = slides[currentSlideIndex].querySelector('.slide-video');
    if (activeVideo) {
      activeVideo.play().catch(err => console.log('Autoplay blocked or not loaded yet:', err));
      
      // Update Slide 2 button state if active
      if (activeVideo.id === 'courtship-video') {
        if (danceBtn) {
          danceBtn.querySelector('span').innerText = 'Stop Courtship Dance';
          danceBtn.classList.add('active-widget-btn');
        }
        if (playPauseIcon) {
          playPauseIcon.innerHTML = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
        }
      }
    } else {
      // Reset Slide 2 button state if moving away
      if (danceBtn) {
        danceBtn.querySelector('span').innerText = 'Trigger Courtship Dance';
        danceBtn.classList.remove('active-widget-btn');
      }
      if (playPauseIcon) {
        playPauseIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
      }
    }
    
    // Reset Slide 7 gallery index
    if (currentSlideIndex === 6 && typeof updateScaleGallery === 'function') {
      updateScaleGallery(0);
    }
  }
  
  // Navigation Button Handlers
  prevBtn.addEventListener('click', () => goToSlide(currentSlideIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlideIndex + 1));
  
  // Keyboard Controls Listener
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (currentSlideIndex < totalSlides - 1) {
        e.preventDefault();
        goToSlide(currentSlideIndex + 1);
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      if (currentSlideIndex > 0) {
        e.preventDefault();
        goToSlide(currentSlideIndex - 1);
      }
    }
  });

  // --- VIEW MODE TOGGLE & FULLSCREEN ---
  toggleViewBtn.addEventListener('click', () => {
    if (appContainer.classList.contains('audience-view')) {
      appContainer.classList.remove('audience-view');
      appContainer.classList.add('presenter-view');
      toggleViewBtn.querySelector('span').innerText = 'Audience Mode';
      toggleViewBtn.classList.remove('accent-btn');
      // Scroll notes box to correct spot after layout shift
      setTimeout(() => {
        const activeNoteSec = document.getElementById(`notes-section-${currentSlideIndex}`);
        if (activeNoteSec) activeNoteSec.scrollIntoView({ block: 'nearest' });
      }, 100);
    } else {
      appContainer.classList.remove('presenter-view');
      appContainer.classList.add('audience-view');
      toggleViewBtn.querySelector('span').innerText = 'Presenter Mode';
      toggleViewBtn.classList.add('accent-btn');
    }
  });
  
  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  });

  // --- SPEAKER SCRIPT TIMER ---
  let timerInterval = null;
  let timerSeconds = 0;
  const timerDisplay = document.getElementById('timer-display');
  const timerToggleBtn = document.getElementById('timer-toggle-btn');
  const timerResetBtn = document.getElementById('timer-reset-btn');
  
  function updateTimerUI() {
    const mins = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
    const secs = (timerSeconds % 60).toString().padStart(2, '0');
    timerDisplay.innerText = `${mins}:${secs}`;
  }
  
  timerToggleBtn.addEventListener('click', () => {
    if (timerInterval) {
      // Pause timer
      clearInterval(timerInterval);
      timerInterval = null;
      timerToggleBtn.innerText = 'Start';
    } else {
      // Start timer
      timerToggleBtn.innerText = 'Pause';
      timerInterval = setInterval(() => {
        timerSeconds++;
        updateTimerUI();
      }, 1000);
    }
  });
  
  timerResetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 0;
    timerToggleBtn.innerText = 'Start';
    updateTimerUI();
  });

  // --- INTERACTIVE SLIDE 1: PULSING EYE TRACKING ---
  const eyePulseGraphic = document.getElementById('interactive-eyes-pulse');
  const pupils = document.querySelectorAll('.pupil');
  
  if (eyePulseGraphic) {
    document.addEventListener('mousemove', (e) => {
      // Only track if Slide 1 is active
      if (currentSlideIndex !== 0) return;
      
      const bounds = eyePulseGraphic.getBoundingClientRect();
      const graphicCenterX = bounds.left + bounds.width / 2;
      const graphicCenterY = bounds.top + bounds.height / 2;
      
      const deltaX = e.clientX - graphicCenterX;
      const deltaY = e.clientY - graphicCenterY;
      const angle = Math.atan2(deltaY, deltaX);
      
      // Keep retina movement range minimal and subtle
      const maxDistance = 6; 
      const moveX = Math.cos(angle) * Math.min(maxDistance, Math.abs(deltaX) / 40);
      const moveY = Math.sin(angle) * Math.min(maxDistance, Math.abs(deltaY) / 40);
      
      pupils.forEach(pupil => {
        pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    });
  }

  // --- INTERACTIVE SLIDE 2: PEACOCK SPIDER COURT DANCE ---
  const danceBtn = document.getElementById('dance-trigger-btn');
  const courtshipVideo = document.getElementById('courtship-video');
  const playPauseIcon = document.getElementById('play-pause-icon');
  
  if (danceBtn && courtshipVideo) {
    danceBtn.addEventListener('click', () => {
      if (courtshipVideo.paused) {
        courtshipVideo.play();
        danceBtn.querySelector('span').innerText = 'Stop Courtship Dance';
        danceBtn.classList.add('active-widget-btn');
        if (playPauseIcon) {
          playPauseIcon.innerHTML = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
        }
      } else {
        courtshipVideo.pause();
        danceBtn.querySelector('span').innerText = 'Trigger Courtship Dance';
        danceBtn.classList.remove('active-widget-btn');
        if (playPauseIcon) {
          playPauseIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
        }
      }
    });
  }

  // --- INTERACTIVE SLIDE 3: COGNITION MAZE STEPPER ---
  const detourNextBtn = document.getElementById('detour-next-btn');
  const detourPrevBtn = document.getElementById('detour-prev-btn');
  const portiaNode = document.getElementById('portia-node');
  const detourStepText = document.getElementById('detour-step-txt');
  const paths = document.querySelectorAll('.maze-path');
  
  const detourSteps = [
    {
      pos: "translate(50,200)",
      desc: "Step 1: Portia spots the web-building prey from a distance. A direct forward approach is blocked and highly dangerous.",
      activePathIdx: -1
    },
    {
      pos: "translate(200,200)",
      desc: "Step 2: Portia moves to the branch split. It turns away from the prey, choosing a circuitous, safer bypass.",
      activePathIdx: 0
    },
    {
      pos: "translate(120,150)",
      desc: "Step 3: Taking a detour! Portia walks up the alternative branch, completely leaving the prey's line of sight.",
      activePathIdx: 1
    },
    {
      pos: "translate(120,60)",
      desc: "Step 4: Portia maintains object permanence—planning the attack even though it cannot see the prey spider.",
      activePathIdx: 1
    },
    {
      pos: "translate(350,60)",
      desc: "Step 5: Silent approach. Portia crawls along the overhead twig directly above the prey's web.",
      activePathIdx: 1
    },
    {
      pos: "translate(350,100)",
      desc: "Step 6: Pounce! Portia drops down into the web from above, catching the target completely off-guard.",
      activePathIdx: 1
    }
  ];
  
  let currentDetourStep = 0;
  
  function updateDetourStep(stepIdx) {
    currentDetourStep = stepIdx;
    const stepData = detourSteps[currentDetourStep];
    
    // Move spider node
    portiaNode.setAttribute('transform', stepData.pos);
    
    // Update label descriptions
    detourStepText.innerHTML = stepData.desc;
    
    // Highlight paths
    paths.forEach((path, idx) => {
      if (idx === stepData.activePathIdx) {
        path.classList.add('active-path');
      } else {
        path.classList.remove('active-path');
      }
    });
    
    // Button controls disabled state
    detourPrevBtn.disabled = currentDetourStep === 0;
    
    if (currentDetourStep === detourSteps.length - 1) {
      detourNextBtn.querySelector('span').innerText = 'Restart Detour';
      detourNextBtn.querySelector('svg').style.transform = 'rotate(180deg)';
    } else {
      detourNextBtn.querySelector('span').innerText = 'Next Detour Step';
      detourNextBtn.querySelector('svg').style.transform = 'rotate(0deg)';
    }
  }
  
  if (detourNextBtn && detourPrevBtn) {
    detourNextBtn.addEventListener('click', () => {
      if (currentDetourStep < detourSteps.length - 1) {
        updateDetourStep(currentDetourStep + 1);
      } else {
        updateDetourStep(0);
      }
    });
    
    detourPrevBtn.addEventListener('click', () => {
      if (currentDetourStep > 0) {
        updateDetourStep(currentDetourStep - 1);
      }
    });
  }

  // --- INTERACTIVE SLIDE 4: COGNITIVE COMPARISON WIDGET ---
  const compTabs = document.querySelectorAll('.comp-tab');
  const compDetailsBox = document.getElementById('comp-details-box');
  
  const compData = {
    "cats-dogs": {
      title: "Cats & Dogs",
      badge: "Cognitive Peer",
      badgeClass: "peer-badge",
      desc: "Jumping spiders share the ability to form mental models of objects that have gone out of view, a milestone known as <strong>Object Permanence</strong> that dogs and cats exhibit.",
      portiaFeature: "Mental Mapping",
      targetFeature: "Mental Mapping"
    },
    "corvids": {
      title: "Birds & Corvids",
      badge: "Cognitive Peer",
      badgeClass: "peer-badge",
      desc: "Like crows and other highly intelligent birds, Portia can plan complex, multi-step <strong>detour routes</strong> in advance, navigating away from the target to find a safer entry point.",
      portiaFeature: "Spatial Planning",
      targetFeature: "Spatial Planning"
    },
    "frogs": {
      title: "Frogs",
      badge: "Tactically Superior",
      badgeClass: "superior-badge",
      desc: "Frogs are purely reactive hunters, snapping instinctively at moving dark spots. In contrast, jumping spiders actively scan their environment, plan paths, and adapt their approach if obstructed.",
      portiaFeature: "Active Strategy",
      targetFeature: "Simple Reflex"
    },
    "web-spiders": {
      title: "Web Spiders",
      badge: "Deceptive Superiority",
      badgeClass: "superior-badge",
      desc: "Web-building spiders rely entirely on mechanical vibration cues. Portia outwits them through <strong>aggressive mimicry</strong>, plucking web strings to deceive them and modifying signals by trial-and-error.",
      portiaFeature: "Trial-and-Error Deception",
      targetFeature: "Rigid Vibration Reflex"
    },
    "insects": {
      title: "Common Insects",
      badge: "Adaptive Superiority",
      badgeClass: "superior-badge",
      desc: "While honeybees and ants demonstrate impressive collective organization, they run rigid, pre-programmed instinct scripts. Portia displays flexible individual planning, adapting strategies to novel situations.",
      portiaFeature: "Individual Adaptability",
      targetFeature: "Rigid Instinct Scripts"
    }
  };

  if (compTabs && compDetailsBox) {
    compTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Toggle active tab class
        compTabs.forEach(t => t.classList.remove('active-tab'));
        tab.classList.add('active-tab');
        
        const compKey = tab.getAttribute('data-comp');
        const data = compData[compKey];
        
        if (data) {
          compDetailsBox.innerHTML = `
            <div class="comp-header">
              <span class="comp-badge ${data.badgeClass}">${data.badge}</span>
              <h4>${data.title}</h4>
            </div>
            <p class="comp-desc">${data.desc}</p>
            <div class="comp-comparison-bar">
              <div class="comp-bar-item">
                <span>Portia Spider</span>
                <span class="comp-status">${data.portiaFeature}</span>
              </div>
              <div class="comp-bar-item">
                <span>${data.title}</span>
                <span class="comp-status">${data.targetFeature}</span>
              </div>
            </div>
          `;
        }
      });
    });
  }

  // --- INTERACTIVE SLIDE 5: OPTICAL DEFOCUS SIMULATOR ---
  const defocusSlider = document.getElementById('defocus-range');
  const toggleLightBtn = document.getElementById('toggle-light-btn');
  const lightRay = document.querySelector('.light-ray-green');
  const spotLayer1 = document.querySelector('#retina-layer-1 .projection-spot');
  const spotLayer2 = document.querySelector('#retina-layer-2 .projection-spot');
  const eyeDesc = document.getElementById('eye-defocus-desc');
  
  let isRedLightMode = false;
  
  function updateDefocusUI() {
    const val = parseInt(defocusSlider.value);
    
    if (isRedLightMode) {
      // In red light, dispersion changes completely. Defocus calculations are ruined.
      // Both spots appear blurry and displaced.
      spotLayer1.style.filter = 'blur(4px)';
      spotLayer1.style.width = '20px';
      spotLayer1.style.height = '20px';
      spotLayer1.style.opacity = '0.7';
      
      spotLayer2.style.filter = 'blur(4.5px)';
      spotLayer2.style.width = '22px';
      spotLayer2.style.height = '22px';
      spotLayer2.style.opacity = '0.6';
      
      eyeDesc.innerHTML = '<strong>RED LIGHT CRIPPLES DEPTH:</strong> In red light, chromatic defocus breaks. Both layers receive blurred images. The spider loses its monocular distance calculator and jumps short.';
    } else {
      // Green light mode - normal depth from defocus
      // Perfect focus target value is 5
      const focusDiff = Math.abs(val - 5);
      
      // Layer 1 focuses sharply at 5
      const blurL1 = focusDiff * 0.9;
      const sizeL1 = 10 + (focusDiff * 2);
      const opacityL1 = 1 - (focusDiff * 0.05);
      spotLayer1.style.filter = blurL1 > 0 ? `blur(${blurL1}px)` : 'none';
      spotLayer1.style.width = `${sizeL1}px`;
      spotLayer1.style.height = `${sizeL1}px`;
      spotLayer1.style.opacity = opacityL1;
      
      // Layer 2 is naturally offset by aberration (focuses sharply around value 8)
      const focusDiffL2 = Math.abs(val - 8);
      const blurL2 = focusDiffL2 * 0.9;
      const sizeL2 = 10 + (focusDiffL2 * 2);
      const opacityL2 = 1 - (focusDiffL2 * 0.05);
      spotLayer2.style.filter = blurL2 > 0 ? `blur(${blurL2}px)` : 'none';
      spotLayer2.style.width = `${sizeL2}px`;
      spotLayer2.style.height = `${sizeL2}px`;
      spotLayer2.style.opacity = opacityL2;
      
      if (val === 5) {
        eyeDesc.innerHTML = '<strong>Target Focused:</strong> Green light strikes Layer 1 sharply. Meanwhile, Layer 2 receives a blurred image. The brain compares this precise blur difference to measure distance.';
      } else {
        eyeDesc.innerHTML = `Prey moves (Distance index: ${val}/10). The blur ratio changes. The spider dynamically calculates distance shift by checking the defocus comparison.`;
      }
    }
  }
  
  if (defocusSlider && toggleLightBtn) {
    defocusSlider.addEventListener('input', updateDefocusUI);
    
    toggleLightBtn.addEventListener('click', () => {
      isRedLightMode = !isRedLightMode;
      
      if (isRedLightMode) {
        lightRay.classList.add('red-light');
        spotLayer1.classList.add('red-spot');
        spotLayer2.classList.add('red-spot');
        toggleLightBtn.querySelector('span').innerText = 'Switch to Green Light';
      } else {
        lightRay.classList.remove('red-light');
        spotLayer1.classList.remove('red-spot');
        spotLayer2.classList.remove('red-spot');
        toggleLightBtn.querySelector('span').innerText = 'Switch to Red Light';
      }
      
      updateDefocusUI();
    });
  }



  // --- INTERACTIVE SLIDE 6: IMAGE COMPARISON GALLERY ---
  const scalePrevBtn = document.getElementById('scale-prev-btn');
  const scaleNextBtn = document.getElementById('scale-next-btn');
  const scaleGalleryImg = document.getElementById('scale-gallery-img');
  const scaleImgCaption = document.getElementById('scale-img-caption');
  
  const scaleGalleryData = [
    {
      src: "peacock_spider.webp",
      desc: "<strong>Small Range (1–5 mm):</strong> These micro-scale jumping spiders live in leaf litter, hunting microscopic insects. Many are smaller than a grain of rice."
    },
    {
      src: "fingertip_size.jpg",
      desc: "<strong>Medium Range (5–15 mm):</strong> The typical size range for many domestic jumping spiders. This is comparable in scale to a fingertip or a small coin."
    },
    {
      src: "large_spider.webp",
      desc: "<strong>Large Range (15–25 mm):</strong> The giants of the family. These heavy-bodied visual hunters can cover a US Quarter and sit comfortably across your finger."
    }
  ];
  
  let currentScaleIdx = 0;
  
  function updateScaleGallery(idx) {
    if (idx < 0 || idx >= scaleGalleryData.length) return;
    currentScaleIdx = idx;
    const data = scaleGalleryData[currentScaleIdx];
    
    if (scaleGalleryImg) {
      scaleGalleryImg.style.opacity = '0';
      setTimeout(() => {
        scaleGalleryImg.src = data.src;
        scaleGalleryImg.style.opacity = '1';
      }, 150);
    }
    
    if (scaleImgCaption) {
      scaleImgCaption.innerHTML = data.desc;
    }
    
    if (scalePrevBtn) {
      scalePrevBtn.disabled = currentScaleIdx === 0;
    }
    
    if (scaleNextBtn) {
      if (currentScaleIdx === scaleGalleryData.length - 1) {
        scaleNextBtn.querySelector('span').innerText = 'Restart Gallery';
        scaleNextBtn.querySelector('svg').style.transform = 'rotate(180deg)';
      } else {
        scaleNextBtn.querySelector('span').innerText = 'Next Size';
        scaleNextBtn.querySelector('svg').style.transform = 'rotate(0deg)';
      }
    }
  }
  
  if (scaleNextBtn && scalePrevBtn) {
    scaleNextBtn.addEventListener('click', () => {
      if (currentScaleIdx < scaleGalleryData.length - 1) {
        updateScaleGallery(currentScaleIdx + 1);
      } else {
        updateScaleGallery(0);
      }
    });
    
    scalePrevBtn.addEventListener('click', () => {
      if (currentScaleIdx > 0) {
        updateScaleGallery(currentScaleIdx - 1);
      }
    });
  }

  // --- APP INITIALIZATION ---
  initPresenterNotes();
  goToSlide(0);
  
});
