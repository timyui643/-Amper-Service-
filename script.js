// ===== Mobile Menu =====
document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const overlay = document.querySelector('.mobile-overlay');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      if (overlay) overlay.classList.toggle('open');
      document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    if (overlay) {
      overlay.addEventListener('click', function () {
        nav.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (overlay) overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // ===== Mobile Dropdown Toggle =====
  document.querySelectorAll('.dropdown > a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle('open');
      }
    });
  });

  // ===== Scroll to Top Button =====
  const scrollBtn = document.querySelector('.scroll-top');
  if (scrollBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    });

    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== Fade-in Animation on Scroll =====
  const fadeEls = document.querySelectorAll('.fade-in');
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeEls.forEach(function (el) {
    observer.observe(el);
  });

  // ===== Smooth Scroll for Anchor Links =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== Header Scroll Effect =====
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      const currentScroll = window.scrollY;
      header.style.boxShadow = currentScroll > 100
        ? '0 4px 30px rgba(0,0,0,0.15)'
        : '0 2px 20px rgba(0,0,0,0.08)';
    });
  }

  // ===== Form Handling =====
  document.querySelectorAll('.cta-form__form, .contacts__form form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('.btn');
      const originalText = btn ? btn.textContent : '';

      if (btn) {
        btn.textContent = 'Отправляем...';
        btn.disabled = true;
      }

      setTimeout(function () {
        if (btn) {
          btn.textContent = '✓ Отправлено!';
          btn.style.background = '#27ae60';
        }
        form.reset();

        setTimeout(function () {
          if (btn) {
            btn.textContent = originalText;
            btn.disabled = false;
            btn.style.background = '';
          }
        }, 3000);
      }, 1500);
    });
  });

  // ===== Phone Mask =====
  document.querySelectorAll('input[type="tel"]').forEach(function (input) {
    input.addEventListener('input', function () {
      let value = this.value.replace(/[^\d+]/g, '');
      if (value.length > 13) value = value.slice(0, 13);
      this.value = value;
    });
  });

  // ===== Active Nav Link Highlighting =====
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && (href === 'index.html' || href === './'))) {
      link.classList.add('active');
    }
  });

  // ===== 3D Logo Mouse Tracking =====
  const logoWrapper = document.querySelector('.logo__wrapper');
  const logo = document.querySelector('.logo');

  if (logoWrapper && logo) {
    logo.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -15;
      const rotateY = ((x - centerX) / centerX) * 20;
      logoWrapper.style.transform =
        'rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.12)';
    });

    logo.addEventListener('mouseleave', function () {
      logoWrapper.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }

  // ===== Electric Discharge Canvas Effect =====
  const topBar = document.querySelector('.top-bar');
  const canvas = document.getElementById('electric-canvas');

  if (topBar && canvas) {
    const ctx = canvas.getContext('2d');
    let animFrame = null;
    let bolts = [];
    let sparkParticles = [];

    function resizeCanvas() {
      const rect = topBar.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Lightning bolt segment
    class Bolt {
      constructor(startX, startY, width, height) {
        this.segments = [];
        this.startX = startX;
        this.startY = startY;
        this.width = width;
        this.height = height;
        this.life = 1.0;
        this.maxLife = 0.4 + Math.random() * 0.3;
        this.decay = 0.02 + Math.random() * 0.03;
        this.generatePath();
      }

      generatePath() {
        this.segments = [];
        let x = this.startX;
        let y = this.startY;
        const targetY = this.startY + (Math.random() - 0.5) * this.height * 0.6;
        const steps = 8 + Math.floor(Math.random() * 8);
        const stepX = this.width / steps;

        for (let i = 0; i <= steps; i++) {
          const offsetY = (Math.random() - 0.5) * this.height * 0.4;
          const progress = i / steps;
          const easeY = y + (targetY - y) * progress + offsetY * (1 - Math.abs(progress - 0.5) * 2);
          this.segments.push({
            x: this.startX + stepX * i,
            y: easeY,
            width: 1.5 + Math.random() * 3 * (1 - progress * 0.5)
          });
        }
      }

      update() {
        this.life -= this.decay;
        return this.life > 0;
      }

      draw(ctx) {
        if (this.segments.length < 2) return;

        const alpha = this.life;
        const glow = ctx.createLinearGradient(
          this.segments[0].x, 0,
          this.segments[this.segments.length - 1].x, 0
        );
        glow.addColorStop(0, 'rgba(253, 208, 23, ' + (alpha * 0.1) + ')');
        glow.addColorStop(0.3, 'rgba(253, 208, 23, ' + (alpha * 0.4) + ')');
        glow.addColorStop(0.5, 'rgba(255, 228, 77, ' + (alpha * 0.8) + ')');
        glow.addColorStop(0.7, 'rgba(253, 208, 23, ' + (alpha * 0.4) + ')');
        glow.addColorStop(1, 'rgba(253, 208, 23, ' + (alpha * 0.1) + ')');

        // Glow layer
        ctx.beginPath();
        ctx.moveTo(this.segments[0].x, this.segments[0].y);
        for (let i = 1; i < this.segments.length; i++) {
          ctx.lineTo(this.segments[i].x, this.segments[i].y);
        }
        ctx.strokeStyle = glow;
        ctx.lineWidth = 4 + Math.random() * 4;
        ctx.shadowColor = 'rgba(253, 208, 23, ' + (alpha * 0.8) + ')';
        ctx.shadowBlur = 20;
        ctx.stroke();

        // Core white-yellow line
        ctx.beginPath();
        ctx.moveTo(this.segments[0].x, this.segments[0].y);
        for (let i = 1; i < this.segments.length; i++) {
          ctx.lineTo(this.segments[i].x, this.segments[i].y);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, ' + (alpha * 0.7) + ')';
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 0;
        ctx.stroke();

        // Branch bolts
        if (this.life > 0.6 && Math.random() > 0.7) {
          const branchIdx = Math.floor(Math.random() * this.segments.length);
          const seg = this.segments[branchIdx];
          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          const bx = seg.x + 10 + Math.random() * 30;
          const by = seg.y + (Math.random() - 0.5) * 20;
          ctx.lineTo(bx, by);
          ctx.strokeStyle = 'rgba(253, 208, 23, ' + (alpha * 0.3) + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Spark particles
    class Spark {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = 30 + Math.random() * 80;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 40;
        this.life = 1.0;
        this.decay = 0.015 + Math.random() * 0.02;
        this.size = 1 + Math.random() * 2;
      }

      update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.vy += 100 * dt; // gravity
        this.life -= this.decay;
        return this.life > 0;
      }

      draw(ctx) {
        const alpha = this.life;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * alpha, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(253, 208, 23, ' + alpha + ')';
        ctx.shadowColor = 'rgba(253, 208, 23, ' + (alpha * 0.5) + ')';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    let lastTime = 0;
    let emitterX = 0;
    let isActive = false;

    function getLogoCenter() {
      const logoEl = document.querySelector('.logo');
      if (!logoEl) return 0;
      const barRect = topBar.getBoundingClientRect();
      const logoRect = logoEl.getBoundingClientRect();
      return logoRect.left + logoRect.width / 2 - barRect.left;
    }

    function emitBolt() {
      const barWidth = canvas.width;
      const barHeight = canvas.height;
      const centerY = barHeight / 2;
      emitterX = getLogoCenter();

      // Main bolt going right
      const boltRight = new Bolt(emitterX, centerY, barWidth - emitterX, barHeight);
      bolts.push(boltRight);

      // Main bolt going left
      if (emitterX > 50) {
        const boltLeft = new Bolt(emitterX, centerY, emitterX, barHeight);
        // Reverse it so it goes left
        const segs = boltLeft.segments;
        const mirroredSegs = segs.map(function (s) {
          return {
            x: emitterX - (s.x - emitterX),
            y: s.y + (Math.random() - 0.5) * 10,
            width: s.width
          };
        });
        boltLeft.segments = mirroredSegs;
        bolts.push(boltLeft);
      }

      // Secondary bolts
      for (let i = 0; i < 2; i++) {
        const startOffX = 0 + Math.random() * barWidth;
        const startOffY = Math.random() * barHeight;
        const dir = Math.random() > 0.5 ? 1 : -1;
        const len = 50 + Math.random() * 150;
        const b = new Bolt(startOffX, startOffY, len * dir, barHeight);
        b.decay = 0.04 + Math.random() * 0.03;
        b.maxLife = 0.3;
        b.life = 0.8;
        bolts.push(b);
      }

      // Sparks at origin point
      for (let i = 0; i < 5; i++) {
        sparkParticles.push(new Spark(emitterX, centerY));
      }
    }

    let emitTimer = 0;

    function animate(time) {
      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0.016;
      lastTime = time;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Emit new bolts periodically while active
      emitTimer += dt;
      if (isActive && emitTimer > 0.08 + Math.random() * 0.15) {
        emitBolt();
        emitTimer = 0;
      }

      // Update and draw bolts
      bolts = bolts.filter(function (b) { return b.update(); });
      bolts.forEach(function (b) { b.draw(ctx); });

      // Update and draw sparks
      sparkParticles = sparkParticles.filter(function (s) { return s.update(dt); });
      sparkParticles.forEach(function (s) { s.draw(ctx); });

      animFrame = requestAnimationFrame(animate);
    }

    // Start/stop on logo hover
    const logoEl = document.querySelector('.logo');
    if (logoEl) {
      logoEl.addEventListener('mouseenter', function () {
        isActive = true;
        canvas.classList.add('active');
        if (!animFrame) {
          animFrame = requestAnimationFrame(animate);
        }
        // Initial burst
        for (let i = 0; i < 3; i++) {
          setTimeout(function () {
            emitBolt();
          }, i * 50);
        }
      });

      logoEl.addEventListener('mouseleave', function () {
        isActive = false;
        canvas.classList.remove('active');
        // Let existing bolts fade naturally
        setTimeout(function () {
          if (!isActive && bolts.length === 0 && sparkParticles.length === 0) {
            cancelAnimationFrame(animFrame);
            animFrame = null;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          }
        }, 500);
      });
    }

    // Start animation loop (idle until triggered)
    animFrame = requestAnimationFrame(animate);
  }

  // ===== Logo Spark Particles (CSS-driven via container) =====
  const logoParticles = document.querySelector('.logo__particles');
  if (logoParticles) {
    // Create tiny floating spark dots around logo
    for (let i = 0; i < 12; i++) {
      const dot = document.createElement('span');
      const size = 2 + Math.random() * 4;
      const angle = Math.random() * Math.PI * 2;
      const dist = 18 + Math.random() * 25;
      const x = Math.cos(angle) * dist;
      const y = Math.sin(angle) * dist;
      const dur = 1 + Math.random() * 2;
      const delay = Math.random() * 2;

      dot.style.cssText =
        'position:absolute;' +
        'width:' + size + 'px;' +
        'height:' + size + 'px;' +
        'background:#FDD017;' +
        'border-radius:50%;' +
        'top:calc(50% + ' + y + 'px);' +
        'left:calc(50% + ' + x + 'px);' +
        'opacity:0;' +
        'box-shadow:0 0 6px #FDD017;' +
        'animation:sparkFloat ' + dur + 's ease-in-out ' + delay + 's infinite;' +
        'pointer-events:none;';
      logoParticles.appendChild(dot);
    }
  }

  // ===== 3D Logo in Hero Section =====
  const hero3DContainer = document.getElementById('hero3D');
  if (hero3DContainer) {
    // Создаем сцену
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000); // Черный фон для контраста

    const camera = new THREE.PerspectiveCamera(
      45, // Угол обзора
      hero3DContainer.clientWidth / hero3DContainer.clientHeight, // Аспект
      0.1, // Ближняя плоскость
      1000 // Дальняя плоскость
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(hero3DContainer.clientWidth, hero3DContainer.clientHeight);
    hero3DContainer.appendChild(renderer.domElement);

    // Освещение
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Создаем 3D-логотип (цилиндр + сфера для стилизации под логотип)
    const geometry = new THREE.Group();

    // Основной цилиндр (как "стержень")
    const cylinderGeo = new THREE.CylinderGeometry(0.2, 0.2, 2, 32);
    const cylinderMat = new THREE.MeshStandardMaterial({
      color: 0xFDD017,
      metalness: 0.8,
      roughness: 0.2
    });
    const cylinder = new THREE.Mesh(cylinderGeo, cylinderMat);
    cylinder.rotation.z = Math.PI / 2; // Горизонтально
    geometry.add(cylinder);

    // Центральная сфера (как "узел")
    const sphereGeo = new THREE.SphereGeometry(0.3, 32, 32);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0xFDD017,
      emissive: 0xFDD017,
      emissiveIntensity: 0.5
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.set(0, 0, 0);
    geometry.add(sphere);

    // Две маленькие сферы по краям
    const smallSphereGeo = new THREE.SphereGeometry(0.15, 16, 16);
    const smallSphereMat = new THREE.MeshStandardMaterial({
      color: 0xFDD017,
      emissive: 0xFDD017,
      emissiveIntensity: 0.3
    });

    const leftSphere = new THREE.Mesh(smallSphereGeo, smallSphereMat);
    leftSphere.position.set(-1, 0, 0);
    geometry.add(leftSphere);

    const rightSphere = new THREE.Mesh(smallSphereGeo, smallSphereMat);
    rightSphere.position.set(1, 0, 0);
    geometry.add(rightSphere);

    scene.add(geometry);

    // Анимация вращения
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      // Плавное вращение вокруг всех осей
      geometry.rotation.x = elapsed * 0.2;
      geometry.rotation.y = elapsed * 0.15;
      geometry.rotation.z = elapsed * 0.1;

      // Пульсирующая центральная сфера
      const scale = 1 + Math.sin(elapsed * 2) * 0.1;
      sphere.scale.set(scale, scale, scale);

      renderer.render(scene, camera);
    }

    animate();

    // Адаптивность при изменении размера окна
    window.addEventListener('resize', () => {
      const width = hero3DContainer.clientWidth;
      const height = hero3DContainer.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    });
  }
});
