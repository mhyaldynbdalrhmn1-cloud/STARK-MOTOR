/* ═══════════════════════════════════════════════════════════════
   SPARKS MOTOR — script.js
   Filter System · Modal · Scroll Animations · Navbar · Parallax
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────── CAR DATA ─────────────────────── */
const CAR_DATA = {
  1: {
    brand: 'Porsche',
    model: '911 Turbo S',
    price: '$230,000',
    category: 'Supercar',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85&auto=format&fit=crop',
    description: 'The Porsche 911 Turbo S is the definitive expression of performance engineering. With all-wheel drive, PDK transmission, and a rear-engine layout refined over six decades, it redefines what a sports car can achieve in every condition. The 3.8-litre twin-turbocharged flat-six delivers 650 hp with turbocharged immediacy and naturally aspirated character simultaneously — a paradox only Porsche could engineer.',
    specs: [
      { label: 'Engine',       value: '3.8L Flat-Six Biturbo' },
      { label: 'Power',        value: '650 hp / 800 Nm' },
      { label: '0–100 km/h',   value: '2.7 seconds' },
      { label: 'Top Speed',    value: '330 km/h' },
      { label: 'Transmission', value: '8-Speed PDK' },
      { label: 'Drive',        value: 'AWD (Porsche Torque Vectoring+)' },
      { label: 'Fuel Economy', value: '11.6 L/100 km' },
      { label: 'Weight',       value: '1,640 kg' },
    ]
  },
  2: {
    brand: 'Tesla',
    model: 'Model S Plaid',
    price: '$90,000',
    category: 'Electric',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1200&q=85&auto=format&fit=crop',
    description: 'The Tesla Model S Plaid is the fastest production sedan ever made. Its tri-motor architecture produces over 1,020 hp with zero tailpipe emissions, achieving a quarter-mile in 9.23 seconds — a figure previously requiring purpose-built race cars. The interior is a masterclass in minimalist technology: a 17-inch landscape touchscreen, 22-way adjustable front seats, and a 960-watt audio system that transforms every journey into an event.',
    specs: [
      { label: 'Motors',        value: 'Tri-Motor Permanent Magnet' },
      { label: 'Power',         value: '1,020 hp / 1,420 Nm' },
      { label: '0–100 km/h',    value: '2.1 seconds' },
      { label: 'Top Speed',     value: '322 km/h' },
      { label: 'Range',         value: '637 km (WLTP)' },
      { label: 'Charging',      value: 'DC Fast Charge: 250 kW' },
      { label: 'Battery',       value: '100 kWh (usable)' },
      { label: 'Drive',         value: 'AWD with Torque Vectoring' },
    ]
  },
  3: {
    brand: 'Lamborghini',
    model: 'Urus S',
    price: '$240,000',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=85&auto=format&fit=crop',
    description: 'The Lamborghini Urus S is the world\'s first Super Sport Utility Vehicle — a concept so extreme it required Lamborghini to invent an entirely new vehicle category. Underneath the aggressive exterior lies a 4.0-litre twin-turbocharged V8 producing 666 hp, active torque vectoring across all four wheels, and an adaptive air suspension that can lower the car by 70mm for track driving. The Urus S is a Lamborghini with a rear seat — nothing more, nothing less.',
    specs: [
      { label: 'Engine',       value: '4.0L V8 Twin-Turbo' },
      { label: 'Power',        value: '666 hp / 850 Nm' },
      { label: '0–100 km/h',   value: '3.5 seconds' },
      { label: 'Top Speed',    value: '305 km/h' },
      { label: 'Transmission', value: '8-Speed Torque Converter' },
      { label: 'Drive',        value: 'AWD with Active Torque Vectoring' },
      { label: 'Brakes',       value: 'Carbon Ceramic (Optional)' },
      { label: 'Weight',       value: '2,150 kg' },
    ]
  },
  4: {
    brand: 'Mercedes-AMG',
    model: 'G 63 AMG',
    price: '$180,000',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=1200&q=85&auto=format&fit=crop',
    description: 'Since 1979, the G-Class silhouette has remained virtually unchanged — because nothing needed changing. The AMG G 63 takes this icon and inserts a 4.0-litre biturbo V8 producing 585 hp, while retaining three 100% differential locks, a ladder-frame chassis, and a turning circle that defies physics at its size. It is simultaneously the most capable off-road vehicle in our collection and the most recognisable status symbol on any street in the world.',
    specs: [
      { label: 'Engine',       value: '4.0L V8 Biturbo (AMG)' },
      { label: 'Power',        value: '585 hp / 850 Nm' },
      { label: '0–100 km/h',   value: '4.5 seconds' },
      { label: 'Top Speed',    value: '240 km/h (limited)' },
      { label: 'Transmission', value: '9G-TRONIC Automatic' },
      { label: 'Drive',        value: 'Permanent AWD + 3 Diff Locks' },
      { label: 'Ground Clearance', value: '241 mm' },
      { label: 'Weight',       value: '2,560 kg' },
    ]
  },
  5: {
    brand: 'BMW',
    model: 'i7 M70 xDrive',
    price: '$168,000',
    category: 'Electric',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85&auto=format&fit=crop',
    description: 'The BMW i7 M70 xDrive is BMW\'s most powerful production car ever created — a statement usually reserved for track-bred sports cars, not a long-wheelbase luxury saloon. The dual-motor setup produces 659 hp and 1,015 Nm of instantaneous torque, while the rear cabin offers a 31.3-inch foldout theatre screen, individual reclining seats with calf rests, and an 18-speaker Bowers & Wilkins Diamond Surround Sound System. Power and serenity, in perfect tension.',
    specs: [
      { label: 'Motors',       value: 'Dual-Motor (AWD)' },
      { label: 'Power',        value: '659 hp / 1,015 Nm' },
      { label: '0–100 km/h',   value: '3.7 seconds' },
      { label: 'Top Speed',    value: '250 km/h (limited)' },
      { label: 'Range',        value: '488 km (WLTP)' },
      { label: 'Charging',     value: 'DC Fast Charge: 195 kW' },
      { label: 'Battery',      value: '101.7 kWh (usable)' },
      { label: 'Weight',       value: '2,715 kg' },
    ]
  },
  6: {
    brand: 'Audi',
    model: 'RS e-tron GT',
    price: '$147,000',
    category: 'Electric',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=85&auto=format&fit=crop',
    description: 'The Audi RS e-tron GT is what happens when Audi Sport approaches electric mobility with no compromises. Sharing its platform with the Porsche Taycan, the RS variant produces 637 hp in standard mode and up to 646 hp with launch control engaged. The two-speed rear transmission is a motorsport-derived engineering tour de force: the first gear maximises acceleration off the line; the second extends high-speed efficiency. It remains one of the most dynamically resolved electric grand tourers on the market.',
    specs: [
      { label: 'Motors',       value: 'Dual Permanent Magnet' },
      { label: 'Power',        value: '637 hp / 830 Nm' },
      { label: '0–100 km/h',   value: '3.3 seconds' },
      { label: 'Top Speed',    value: '250 km/h (limited)' },
      { label: 'Range',        value: '495 km (WLTP)' },
      { label: 'Charging',     value: 'DC Fast Charge: 270 kW' },
      { label: 'Transmission', value: '2-Speed Rear (Sport)' },
      { label: 'Weight',       value: '2,347 kg' },
    ]
  },
  7: {
    brand: 'Bentley',
    model: 'Continental GT Speed',
    price: '$298,000',
    category: 'Supercar',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=85&auto=format&fit=crop',
    description: 'The Bentley Continental GT Speed represents the summit of the GT concept: a car that can comfortably cross continents yet, when provoked, reveals a deeply involving sports car beneath. The handcrafted 6.0-litre W12 engine produces 659 hp delivered with imperious smoothness. The all-wheel steering, 48-volt active anti-roll system, and electronically controlled limited-slip differential are invisible when not needed but transform the car when the road begins to wind.',
    specs: [
      { label: 'Engine',       value: '6.0L W12 Biturbo' },
      { label: 'Power',        value: '659 hp / 900 Nm' },
      { label: '0–100 km/h',   value: '3.6 seconds' },
      { label: 'Top Speed',    value: '335 km/h' },
      { label: 'Transmission', value: '8-Speed Dual-Clutch' },
      { label: 'Drive',        value: 'AWD with e-Diff' },
      { label: 'Interior',     value: 'Hand-stitched Leather & Veneer' },
      { label: 'Weight',       value: '2,244 kg' },
    ]
  },
  8: {
    brand: 'Mercedes-Maybach',
    model: 'S 680 4MATIC',
    price: '$215,000',
    category: 'Luxury Sedan',
    image: 'https://images.unsplash.com/photo-1622194992274-9adcbb7e44a7?w=1200&q=85&auto=format&fit=crop',
    description: 'The Mercedes-Maybach S 680 is the most luxurious road car produced at scale in the world. Its 6.0-litre V12 engine turns with the smoothness of a mechanical watch — 612 hp delivered so silently that the most notable soundtrack is the Burmester 4D surround sound system. The rear cabin is designed with the language of a private jet: individually reclining Maybach Executive seats, a built-in fragrance system, and a "First Class" partition. This is not a car. It is an experience.',
    specs: [
      { label: 'Engine',       value: '6.0L V12 Biturbo' },
      { label: 'Power',        value: '612 hp / 1,000 Nm' },
      { label: '0–100 km/h',   value: '4.5 seconds' },
      { label: 'Top Speed',    value: '250 km/h (limited)' },
      { label: 'Transmission', value: '9G-TRONIC Plus' },
      { label: 'Drive',        value: '4MATIC AWD' },
      { label: 'Wheelbase',    value: '+180 mm vs standard S' },
      { label: 'Weight',       value: '2,400 kg' },
    ]
  }
};

/* ─────────────────────── NAVBAR ─────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id], footer[id]');
  const links = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ─────────────────────── BACK TO TOP ─────────────────────── */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─────────────────────── FILTER SYSTEM ─────────────────────── */
(function initFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards   = document.querySelectorAll('.car-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match) {
          card.classList.remove('hidden');
          // Staggered re-reveal
          card.style.animationDelay = '';
          void card.offsetWidth; // reflow
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

/* ─────────────────────── MODAL ─────────────────────── */
(function initModal() {
  const overlay  = document.getElementById('modalOverlay');
  const modal    = document.getElementById('carModal');
  const closeBtn = document.getElementById('modalClose');
  const closeBtnBottom = document.getElementById('modalCloseBtn');

  const modalImg   = document.getElementById('modalImg');
  const modalBadge = document.getElementById('modalBadge');
  const modalBrand = document.getElementById('modalBrand');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc  = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');

  function openModal(id) {
    const car = CAR_DATA[id];
    if (!car) return;

    modalImg.src = car.image;
    modalImg.alt = `${car.brand} ${car.model}`;
    modalBadge.textContent = car.category;
    modalBrand.textContent = car.brand;
    modalTitle.textContent = car.model;
    modalPrice.textContent = car.price;
    modalDesc.textContent  = car.description;

    // Build spec grid
    modalSpecs.innerHTML = car.specs.map(s => `
      <div class="modal-spec">
        <div class="modal-spec-label">${s.label}</div>
        <div class="modal-spec-value">${s.value}</div>
      </div>
    `).join('');

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    modal.scrollTop = 0;
  }

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Open on card button click
  document.querySelectorAll('.btn-details').forEach(btn => {
    btn.addEventListener('click', () => openModal(Number(btn.dataset.id)));
  });

  // Close handlers
  closeBtn.addEventListener('click', closeModal);
  if (closeBtnBottom) closeBtnBottom.addEventListener('click', closeModal);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
})();

/* ─────────────────────── INTERSECTION OBSERVER (SCROLL REVEAL) ─────────────────────── */
(function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(el => observer.observe(el));

  // Car cards staggered reveal
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const cards = entry.target.querySelectorAll('.car-card');
        cards.forEach((card, idx) => {
          card.style.transitionDelay = `${idx * 80}ms`;
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px)';
          card.style.transition = 'opacity .6s ease, transform .6s cubic-bezier(.16,1,.3,1)';
          requestAnimationFrame(() => {
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 60 + idx * 80);
          });
        });
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  const grid = document.getElementById('carGrid');
  if (grid) cardObserver.observe(grid);
})();

/* ─────────────────────── 3D CARD TILT EFFECT ─────────────────────── */
(function initCardTilt() {
  const cards = document.querySelectorAll('.car-card');

  const INTENSITY = 8; // degrees

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect  = card.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) / (rect.width  / 2);
      const dy    = (e.clientY - cy) / (rect.height / 2);
      const rotX  = -dy * INTENSITY;
      const rotY  =  dx * INTENSITY;

      card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.015)`;
      card.style.transition = 'transform .1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .5s cubic-bezier(.4,0,.2,1), border-color .3s ease, box-shadow .3s ease';
    });
  });
})();

/* ─────────────────────── HERO PARALLAX ─────────────────────── */
(function initHeroParallax() {
  const heroImg = document.querySelector('.hero-bg-img');
  if (!heroImg) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
      heroImg.style.transform = `scale(1.04) translateY(${y * 0.22}px)`;
    }
  }, { passive: true });
})();

/* ─────────────────────── HERO BADGE GLOW PULSE ─────────────────────── */
(function heroEntrance() {
  // Trigger initial reveal on load
  document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
    setTimeout(() => el.classList.add('in-view'), 200 + i * 130);
  });
})();

/* ─────────────────────── BOOKING MODAL ─────────────────────── */
(function initBooking() {
  const WHATSAPP_NUMBER = '201092967490'; // Egypt country code 20 + number

  const bookingOverlay  = document.getElementById('bookingOverlay');
  const bookingClose    = document.getElementById('bookingClose');
  const openBookingBtn  = document.getElementById('openBookingBtn');
  const requestCallback = document.getElementById('requestCallbackBtn');
  const bookingSubmit   = document.getElementById('bookingSubmit');
  const bookingDone     = document.getElementById('bookingDone');
  const formError       = document.getElementById('formError');

  // Fields
  const fName    = () => document.getElementById('bkName').value.trim();
  const fPhone   = () => document.getElementById('bkPhone').value.trim();
  const fCar     = () => document.getElementById('bkCar').value.trim();
  const fDate    = () => document.getElementById('bkDate').value;
  const fTime    = () => document.getElementById('bkTime').value;
  const fPurpose = () => document.getElementById('bkPurpose').value;
  const fNotes   = () => document.getElementById('bkNotes').value.trim();

  // Current car context (set when opened from a car modal)
  let currentCarContext = '';

  function openBooking(preselect) {
    currentCarContext = preselect || '';
    if (preselect) {
      const sel = document.getElementById('bkCar');
      for (let i = 0; i < sel.options.length; i++) {
        if (sel.options[i].text.startsWith(preselect)) {
          sel.selectedIndex = i;
          break;
        }
      }
    }
    // Set min date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('bkDate').min = today;

    // Show step 1, hide step 2
    document.getElementById('bookingStep1').style.display = '';
    document.getElementById('bookingStep2').style.display = 'none';

    formError.textContent = '';
    bookingOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeBooking() {
    bookingOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Open triggers
  if (openBookingBtn) openBookingBtn.addEventListener('click', () => openBooking());

  if (requestCallback) {
    requestCallback.addEventListener('click', () => {
      // Pull car name from the currently open car modal
      const carTitle = document.getElementById('modalBrand').textContent + ' ' + document.getElementById('modalTitle').textContent;
      document.getElementById('modalOverlay').classList.remove('active');
      openBooking(carTitle);
    });
  }

  // Close triggers
  bookingClose.addEventListener('click', closeBooking);
  bookingOverlay.addEventListener('click', e => { if (e.target === bookingOverlay) closeBooking(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && bookingOverlay.classList.contains('active')) closeBooking(); });
  if (bookingDone) bookingDone.addEventListener('click', closeBooking);

  // Submit → validate → build WhatsApp message → open wa.me
  bookingSubmit.addEventListener('click', () => {
    formError.textContent = '';

    // Validation
    if (!fName()) { showError('Please enter your full name.'); return; }
    if (!fPhone()) { showError('Please enter your WhatsApp number.'); return; }
    if (!fCar())   { showError('Please select a vehicle of interest.'); return; }
    if (!fDate())  { showError('Please select a preferred visit date.'); return; }

    // Format date nicely
    const dateObj = new Date(fDate());
    const dateFormatted = dateObj.toLocaleDateString('en-GB', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

    // Build the WhatsApp message
    const lines = [
      '🚗 *NEW SHOWROOM BOOKING — SPARKS MOTOR*',
      '─────────────────────────',
      `👤 *Name:* ${fName()}`,
      `📱 *Contact Number:* ${fPhone()}`,
      `🏎️ *Vehicle of Interest:* ${fCar()}`,
      `📅 *Visit Date:* ${dateFormatted}`,
      fTime()    ? `🕐 *Preferred Time:* ${fTime()}`       : null,
      fPurpose() ? `🎯 *Purpose:* ${fPurpose()}`           : null,
      fNotes()   ? `📝 *Notes:* ${fNotes()}`               : null,
      '─────────────────────────',
      '⚡ Sent from SparksMotor.com',
    ].filter(Boolean).join('\n');

    const encoded = encodeURIComponent(lines);
    const waURL   = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

    // Show confirmation step
    document.getElementById('bookingStep1').style.display = 'none';
    document.getElementById('bookingStep2').style.display = '';

    document.getElementById('confirmText').textContent =
      `Thank you, ${fName()}! Your booking request for the ${fCar()} on ${dateFormatted} has been prepared.`;

    document.getElementById('confirmDetails').innerHTML = `
      <div class="confirm-row"><span>Vehicle</span><strong>${fCar()}</strong></div>
      <div class="confirm-row"><span>Date</span><strong>${dateFormatted}</strong></div>
      ${fTime() ? `<div class="confirm-row"><span>Time</span><strong>${fTime()}</strong></div>` : ''}
      ${fPurpose() ? `<div class="confirm-row"><span>Purpose</span><strong>${fPurpose()}</strong></div>` : ''}
      <div class="confirm-row"><span>Contact</span><strong>${fPhone()}</strong></div>
    `;

    // Open WhatsApp
    window.open(waURL, '_blank');
  });

  function showError(msg) {
    formError.textContent = msg;
    formError.style.display = 'block';
  }
})();
