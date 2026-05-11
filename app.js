// ===== JUGAAD MASTER — APP LOGIC =====
document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const componentsInput = document.getElementById('components-input');
  const requestInput = document.getElementById('request-input');
  const generateBtn = document.getElementById('generate-btn');
  const btnText = generateBtn.querySelector('.btn-text');
  const btnLoading = generateBtn.querySelector('.btn-loading');
  const charCount = document.getElementById('char-count');
  const resultsSection = document.getElementById('results-section');
  const resultsContainer = document.querySelector('.results-container');
  const uploadZone = document.getElementById('upload-zone');
  const photoInput = document.getElementById('photo-input');
  const photoPreview = document.getElementById('photo-preview');
  const previewImage = document.getElementById('preview-image');
  const removePhotoBtn = document.getElementById('remove-photo');
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');

  // ===== PARTICLE BACKGROUND =====
  let particles = [];
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 245, 160, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 60; i++) particles.push(new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 217, 245, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ===== STAT COUNTER ANIMATION =====
  const statNumbers = document.querySelectorAll('.stat-number');
  const observerOptions = { threshold: 0.5 };
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNumbers.forEach(el => {
          const target = parseInt(el.dataset.target);
          let current = 0;
          const increment = target / 40;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current);
          }, 30);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  // ===== PRESET BUTTONS =====
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      componentsInput.value = btn.dataset.components;
      charCount.textContent = componentsInput.value.length;
      validateInput();
      componentsInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      componentsInput.focus();
      // Visual feedback
      btn.style.borderColor = 'var(--accent-green)';
      btn.style.color = 'var(--accent-green)';
      setTimeout(() => { btn.style.borderColor = ''; btn.style.color = ''; }, 1000);
    });
  });

  // ===== INPUT VALIDATION =====
  function validateInput() {
    const hasComponents = componentsInput.value.trim().length > 5;
    generateBtn.disabled = !hasComponents;
  }

  componentsInput.addEventListener('input', () => {
    charCount.textContent = componentsInput.value.length;
    validateInput();
  });

  // ===== PHOTO UPLOAD WITH AI SCANNER =====
  const scanOverlay = document.getElementById('scan-overlay');
  const scanScanning = document.getElementById('scan-scanning');
  const scanSuccess = document.getElementById('scan-success');
  const scanError = document.getElementById('scan-error');
  const scanErrorMsg = document.getElementById('scan-error-msg');
  const scanStatus = document.getElementById('scan-status');
  let currentFile = null;

  uploadZone.addEventListener('click', () => photoInput.click());
  uploadZone.addEventListener('dragover', (e) => { e.preventDefault(); uploadZone.classList.add('drag-over'); });
  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
  uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');
    if (e.dataTransfer.files.length) handlePhoto(e.dataTransfer.files[0]);
  });
  photoInput.addEventListener('change', (e) => {
    if (e.target.files.length) handlePhoto(e.target.files[0]);
  });

  function setScanState(state) {
    scanScanning.classList.toggle('hidden', state !== 'scanning');
    scanSuccess.classList.toggle('hidden', state !== 'success');
    scanError.classList.toggle('hidden', state !== 'error');
    scanOverlay.classList.toggle('scan-active', state === 'scanning');
    scanOverlay.classList.toggle('scan-done', state === 'success' || state === 'error');
  }

  async function handlePhoto(file) {
    if (!file.type.startsWith('image/')) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be under 5MB');
      return;
    }

    currentFile = file;

    // Show preview immediately
    const reader = new FileReader();
    reader.onload = (e) => {
      previewImage.src = e.target.result;
      photoPreview.classList.remove('hidden');
      uploadZone.style.display = 'none';
    };
    reader.readAsDataURL(file);

    // Start AI scan
    setScanState('scanning');
    scanStatus.classList.remove('hidden');

    try {
      const result = await JugaadScanner.scanPhoto(file);

      // Populate components input with detected items
      componentsInput.value = result.components;
      charCount.textContent = componentsInput.value.length;
      validateInput();

      setScanState('success');

      // Highlight the components field briefly
      componentsInput.classList.add('scan-highlight');
      setTimeout(() => componentsInput.classList.remove('scan-highlight'), 2000);

    } catch (err) {
      console.error('Scan failed:', err);
      setScanState('error');
      scanErrorMsg.textContent = err.message.length > 60
        ? err.message.substring(0, 57) + '...'
        : err.message;
    }
  }

  removePhotoBtn.addEventListener('click', () => {
    photoPreview.classList.add('hidden');
    uploadZone.style.display = '';
    photoInput.value = '';
    currentFile = null;
    setScanState('scanning'); // Reset state
    scanStatus.classList.add('hidden');
  });

  // ===== GENERATE PROJECT =====
  generateBtn.addEventListener('click', async () => {
    if (generateBtn.disabled) return;
    // Show loading
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    generateBtn.disabled = true;

    try {
      const result = await JugaadEngine.generate(componentsInput.value, requestInput.value);
      renderResults(result);
    } catch (err) {
      console.error(err);
    } finally {
      btnText.classList.remove('hidden');
      btnLoading.classList.add('hidden');
      validateInput();
    }
  });

  // ===== RENDER RESULTS =====
  function renderResults(data) {
    const { project, reality, materials, additionalItems } = data;
    let html = '';

    // Header
    html += `
      <div class="result-header">
        <span class="result-emoji">${project.emoji}</span>
        <div>
          <h2 class="result-title">${escapeHTML(project.title.replace(project.emoji, '').trim())}</h2>
          <span class="result-tag">Difficulty: ${project.difficulty}</span>
        </div>
      </div>`;

    // Reality Check
    if (reality) {
      html += `
        <div class="reality-check">
          <div class="reality-check-header">
            <span>🧪</span> Reality Check
          </div>
          <p>${escapeHTML(reality.humor)}</p>
          <p style="margin-top:8px;color:var(--accent-purple);font-weight:600;">
            ✨ Instead, we're building: <em>${escapeHTML(reality.alt)}</em>
          </p>
        </div>`;
    }

    // Science
    html += `
      <div class="science-block">
        <div class="science-block-header">
          <span>🔬</span> The Science / Mechanism
        </div>
        <p>${escapeHTML(project.science)}</p>
      </div>`;

    // Materials
    html += `
      <div class="materials-block">
        <div class="materials-title">
          <span>🧰</span> Materials Used
        </div>
        <div class="materials-grid">`;
    materials.forEach(m => {
      html += `<div class="material-chip"><span class="chip-icon">✓</span> ${escapeHTML(m)}</div>`;
    });
    if (additionalItems.length > 0) {
      additionalItems.forEach(item => {
        html += `<div class="material-chip" style="border-color:rgba(245,158,11,0.3);color:var(--accent-amber)"><span class="chip-icon" style="color:var(--accent-amber)">+</span> ${escapeHTML(item)}</div>`;
      });
    }
    html += `</div></div>`;

    // Steps
    html += `
      <div class="steps-block">
        <div class="steps-title">
          <span>🛠️</span> Step-by-Step Build
        </div>`;
    project.steps.forEach((step, i) => {
      html += `
        <div class="build-step" style="--step-delay:${i + 1}">
          <div class="step-num">${i + 1}</div>
          <div class="step-content">
            <h4>${escapeHTML(step.title)}</h4>
            <p>${escapeHTML(step.desc)}</p>
          </div>
        </div>`;
    });
    html += `</div>`;

    // Safety
    if (project.safetyNote) {
      html += `
        <div class="result-safety">
          <span>🛡️</span>
          <div><strong>Safety Note:</strong> ${escapeHTML(project.safetyNote)}</div>
        </div>`;
    }

    // YouTube video section
    html += buildYoutubeSection(project.title.replace(project.emoji, '').trim());

    // New project button
    html += buildNewProjectBtn();

    resultsContainer.innerHTML = html;
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    bindNewProjectBtn();
  }

  // ===== RENDER GALLERY PROJECT BUILD PLAN =====
  // Generates a full build plan directly from a gallery project
  function renderGalleryResult(galleryProject) {
    const [name, emoji, category, difficulty, materials, description] = galleryProject;
    const matList = materials.split(',').map(m => m.trim()).filter(Boolean);
    const diffMeta = (typeof DIFFICULTY_META !== 'undefined' && DIFFICULTY_META[difficulty]) || { color: '#94a3b8', label: difficulty };
    const catMeta = (typeof CATEGORY_META !== 'undefined' && CATEGORY_META[category]) || { icon: '📁', color: '#94a3b8' };

    // Generate smart steps based on materials and project description
    const steps = generateSmartSteps(name, matList, description, category);

    let html = '';

    // Header
    html += `
      <div class="result-header">
        <span class="result-emoji">${emoji}</span>
        <div>
          <h2 class="result-title">${escapeHTML(name)}</h2>
          <span class="result-tag">Difficulty: ${escapeHTML(difficulty)}</span>
          <span class="result-tag" style="background:${catMeta.color}18;border-color:${catMeta.color}30;color:${catMeta.color};margin-left:6px;">${catMeta.icon} ${escapeHTML(category)}</span>
        </div>
      </div>`;

    // Description / Science
    html += `
      <div class="science-block">
        <div class="science-block-header">
          <span>📖</span> Project Overview
        </div>
        <p>${escapeHTML(description)}</p>
      </div>`;

    // Materials
    html += `
      <div class="materials-block">
        <div class="materials-title">
          <span>🧰</span> Materials Needed
        </div>
        <div class="materials-grid">`;
    matList.forEach(m => {
      html += `<div class="material-chip"><span class="chip-icon">✓</span> ${escapeHTML(m)}</div>`;
    });
    html += `</div></div>`;

    // Steps
    html += `
      <div class="steps-block">
        <div class="steps-title">
          <span>🛠️</span> Step-by-Step Build
        </div>`;
    steps.forEach((step, i) => {
      html += `
        <div class="build-step" style="--step-delay:${i + 1}">
          <div class="step-num">${i + 1}</div>
          <div class="step-content">
            <h4>${escapeHTML(step.title)}</h4>
            <p>${escapeHTML(step.desc)}</p>
          </div>
        </div>`;
    });
    html += `</div>`;

    // Safety
    html += `
      <div class="result-safety">
        <span>🛡️</span>
        <div><strong>Safety Note:</strong> Always work in a well-ventilated area. Use proper safety gear (gloves, eye protection) when cutting or gluing. Supervise children during builds. Use only low-voltage (≤5V) power sources for electronics.</div>
      </div>`;

    // YouTube video section
    html += buildYoutubeSection(name);

    // New project button
    html += buildNewProjectBtn();

    resultsContainer.innerHTML = html;
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    bindNewProjectBtn();
  }

  // Generate context-aware build steps from materials + description
  function generateSmartSteps(name, matList, description, category) {
    const steps = [];
    const nameLower = name.toLowerCase();
    const descLower = description.toLowerCase();

    // Step 1: Always gather materials
    steps.push({
      title: 'Gather Your Materials',
      desc: `Collect all the required items: ${matList.join(', ')}. Clean and prepare any recycled or waste materials. Lay everything out on a clean workspace.`
    });

    // Step 2: Preparation based on category/materials
    const cutItems = matList.filter(m => {
      const l = m.toLowerCase();
      return l.includes('cardboard') || l.includes('bottle') || l.includes('paper') || l.includes('fabric') || l.includes('can') || l.includes('box') || l.includes('carton') || l.includes('wood') || l.includes('stick');
    });
    if (cutItems.length > 0) {
      steps.push({
        title: 'Measure & Cut',
        desc: `Measure and cut your ${cutItems.join(', ')} to the required sizes. Use a ruler for accuracy and a craft knife or scissors for clean edges. Mark your cut lines with a pencil before cutting.`
      });
    } else {
      steps.push({
        title: 'Prepare Components',
        desc: `Prepare all your components. Clean any recycled items, remove labels or residue, and organize materials by type. Make sure everything is dry and ready to use.`
      });
    }

    // Step 3: Assembly / Construction
    const hasGlue = matList.some(m => m.toLowerCase().includes('glue'));
    const hasTape = matList.some(m => m.toLowerCase().includes('tape'));
    const hasWire = matList.some(m => m.toLowerCase().includes('wire'));
    const hasString = matList.some(m => m.toLowerCase().includes('string') || m.toLowerCase().includes('rope'));
    const joinMethod = hasGlue ? 'glue' : hasTape ? 'tape' : hasWire ? 'wire' : hasString ? 'string' : 'glue or tape';

    steps.push({
      title: 'Build the Main Structure',
      desc: `Assemble the core structure of your ${name.toLowerCase()}. ${description} Use ${joinMethod} to securely attach the main pieces together. Work slowly and let adhesive dry between steps for a sturdy build.`
    });

    // Step 4: Category-specific steps
    if (category === 'Electronics' || matList.some(m => { const l = m.toLowerCase(); return l.includes('led') || l.includes('motor') || l.includes('battery') || l.includes('wire') || l.includes('buzzer') || l.includes('switch'); })) {
      steps.push({
        title: 'Wire the Electronics',
        desc: `Connect the electronic components. Strip wire ends, make secure connections, and double-check polarity (+ to +, − to −). Test each connection individually before completing the full circuit. Use insulating tape on exposed joints.`
      });
    } else if (category === 'Science') {
      steps.push({
        title: 'Set Up the Experiment',
        desc: `Carefully set up the scientific components following the project concept. Ensure all measurements are accurate for the best results. Document your setup so you can replicate or adjust the experiment.`
      });
    } else if (matList.some(m => { const l = m.toLowerCase(); return l.includes('paint') || l.includes('color') || l.includes('marker'); })) {
      steps.push({
        title: 'Add Color & Design',
        desc: `Paint or decorate your project. Apply a base coat first and let it dry before adding details. Use multiple thin coats rather than one thick coat for the best finish. Let each layer dry completely.`
      });
    } else {
      steps.push({
        title: 'Add Details & Reinforce',
        desc: `Attach any remaining components and details. Reinforce joints and connections to make sure the structure is solid. Check that all parts are securely fastened and functioning correctly.`
      });
    }

    // Step 5: Finishing touches
    steps.push({
      title: 'Finishing Touches',
      desc: `Add any final decorative or functional details. Clean up excess glue or rough edges. Make sure everything moves freely if it should, and is firmly attached if it shouldn't. Stand back and admire your work!`
    });

    // Step 6: Test & Enjoy
    steps.push({
      title: 'Test & Enjoy',
      desc: `Test your completed ${name.toLowerCase()} to make sure everything works as expected. Make adjustments if needed. Show it off to friends and family — you just turned waste into something awesome! 🎉`
    });

    return steps;
  }

  // Shared helper: New Project button HTML
  function buildNewProjectBtn() {
    return `
      <button class="new-project-btn" id="new-project-btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14m-7-7h14"/></svg>
        Build Another Project
      </button>`;
  }

  // Shared helper: bind new project button
  function bindNewProjectBtn() {
    document.getElementById('new-project-btn').addEventListener('click', () => {
      resultsSection.classList.add('hidden');
      componentsInput.value = '';
      requestInput.value = '';
      charCount.textContent = '0';
      validateInput();
      document.getElementById('input-section').scrollIntoView({ behavior: 'smooth' });
    });
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // Generate a YouTube search URL for a project
  function youtubeSearchUrl(projectName) {
    const query = encodeURIComponent(`DIY ${projectName} tutorial using waste materials`);
    return `https://www.youtube.com/results?search_query=${query}`;
  }

  // Build YouTube link button HTML
  function buildYoutubeLink(projectName) {
    const url = youtubeSearchUrl(projectName);
    return `
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="youtube-link" onclick="event.stopPropagation();">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>
        <span>Watch Tutorial</span>
      </a>`;
  }

  // Build YouTube video section for build plan results
  function buildYoutubeSection(projectName) {
    const url = youtubeSearchUrl(projectName);
    return `
      <div class="youtube-section">
        <div class="youtube-section-header">
          <span>🎬</span> Video Tutorials
        </div>
        <p class="youtube-section-desc">Watch step-by-step video tutorials on YouTube to help you build this project:</p>
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="youtube-btn">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>
          <span>Search "${escapeHTML(projectName)}" on YouTube</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17l9.2-9.2M17 17V7.8H7.8"/></svg>
        </a>
      </div>`;
  }

  // ===== SMOOTH SCROLL FOR NAV =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ===== PROJECT GALLERY =====
  const galleryGrid = document.getElementById('gallery-grid');
  const gallerySearch = document.getElementById('gallery-search');
  const galleryCount = document.getElementById('gallery-count');
  const categoryFilters = document.getElementById('category-filters');
  const difficultyFilters = document.getElementById('difficulty-filters');
  const loadMoreBtn = document.getElementById('load-more-btn');
  const loadMoreWrap = document.getElementById('gallery-load-more');
  const galleryModal = document.getElementById('gallery-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  // State
  let currentCategory = 'all';
  let currentDifficulty = 'all';
  let searchQuery = '';
  let visibleCount = 12; // cards shown per "page"

  // Build category filter buttons from data
  if (typeof GALLERY_PROJECTS !== 'undefined' && typeof CATEGORY_META !== 'undefined') {
    const categories = [...new Set(GALLERY_PROJECTS.map(p => p[2]))];
    categories.forEach(cat => {
      const meta = CATEGORY_META[cat] || { icon: '📁', color: '#94a3b8' };
      const btn = document.createElement('button');
      btn.className = 'filter-btn';
      btn.dataset.cat = cat;
      btn.textContent = `${meta.icon} ${cat}`;
      categoryFilters.appendChild(btn);
    });
  }

  // Get filtered projects
  function getFilteredProjects() {
    if (typeof GALLERY_PROJECTS === 'undefined') return [];
    return GALLERY_PROJECTS.filter(p => {
      const [name, , category, difficulty, materials, description] = p;
      // Category filter
      if (currentCategory !== 'all' && category !== currentCategory) return false;
      // Difficulty filter
      if (currentDifficulty !== 'all' && difficulty !== currentDifficulty) return false;
      // Search filter
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const searchable = `${name} ${category} ${difficulty} ${materials} ${description}`.toLowerCase();
        if (!searchable.includes(q)) return false;
      }
      return true;
    });
  }

  // Render gallery cards
  function renderGallery() {
    const filtered = getFilteredProjects();
    const toShow = filtered.slice(0, visibleCount);
    galleryGrid.innerHTML = '';

    if (toShow.length === 0) {
      galleryGrid.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🔍</div>
          <div class="no-results-text">No projects found</div>
          <p style="color:var(--text-muted);margin-top:8px;font-size:0.9rem;">Try a different search term or filter.</p>
        </div>`;
    } else {
      toShow.forEach((p, idx) => {
        const [name, emoji, category, difficulty, materials, description] = p;
        const catMeta = (typeof CATEGORY_META !== 'undefined' && CATEGORY_META[category]) || { icon: '📁', color: '#94a3b8' };
        const diffMeta = (typeof DIFFICULTY_META !== 'undefined' && DIFFICULTY_META[difficulty]) || { color: '#94a3b8', label: difficulty };

        const card = document.createElement('div');
        card.className = 'gallery-card';
        card.style.animationDelay = `${Math.min(idx, 11) * 0.04}s`;
        card.innerHTML = `
          <span class="card-emoji">${emoji}</span>
          <div class="card-title">${escapeHTML(name)}</div>
          <div class="card-desc">${escapeHTML(description)}</div>
          <div class="card-meta">
            <span class="card-tag card-tag-cat">${catMeta.icon} ${escapeHTML(category)}</span>
            <span class="card-tag card-tag-diff" style="background:${diffMeta.color}20;color:${diffMeta.color};border-color:${diffMeta.color}40;">${escapeHTML(difficulty)}</span>
          </div>
          <div class="card-materials">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>
            ${escapeHTML(materials)}
          </div>
          ${buildYoutubeLink(name)}`;
        card.addEventListener('click', () => openModal(p));
        galleryGrid.appendChild(card);
      });
    }

    // Update count
    galleryCount.textContent = filtered.length;

    // Show/hide load more
    if (filtered.length > visibleCount) {
      loadMoreWrap.classList.remove('hidden');
    } else {
      loadMoreWrap.classList.add('hidden');
    }
  }

  // Open modal with project details
  function openModal(p) {
    const [name, emoji, category, difficulty, materials, description] = p;
    const catMeta = (typeof CATEGORY_META !== 'undefined' && CATEGORY_META[category]) || { icon: '📁', color: '#94a3b8' };
    const diffMeta = (typeof DIFFICULTY_META !== 'undefined' && DIFFICULTY_META[difficulty]) || { color: '#94a3b8', label: difficulty };
    const matList = materials.split(',').map(m => m.trim()).filter(Boolean);

    const ytUrl = youtubeSearchUrl(name);
    modalBody.innerHTML = `
      <div class="modal-emoji">${emoji}</div>
      <div class="modal-title">${escapeHTML(name)}</div>
      <div class="modal-tags">
        <span class="card-tag card-tag-cat">${catMeta.icon} ${escapeHTML(category)}</span>
        <span class="card-tag card-tag-diff" style="background:${diffMeta.color}20;color:${diffMeta.color};border-color:${diffMeta.color}40;">${escapeHTML(difficulty)}</span>
      </div>
      <div class="modal-desc">${escapeHTML(description)}</div>
      <div class="modal-materials-title">🧰 Materials Needed</div>
      <div class="modal-materials-list">
        ${matList.map(m => `<span class="modal-material-chip">${escapeHTML(m)}</span>`).join('')}
      </div>
      <div class="modal-actions">
        <button class="modal-cta" id="modal-use-idea">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          Use This Idea — Generate Build Plan
        </button>
        <a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="modal-youtube-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>
          Watch Tutorial on YouTube
        </a>
      </div>`;

    galleryModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // "Use this idea" → directly generate and render the build plan
    document.getElementById('modal-use-idea').addEventListener('click', () => {
      galleryModal.classList.add('hidden');
      document.body.style.overflow = '';
      // Show loading briefly for UX feel
      componentsInput.value = materials;
      charCount.textContent = componentsInput.value.length;
      requestInput.value = name;
      validateInput();
      // Directly render the gallery project build plan
      renderGalleryResult(p);
    });
  }

  // Close modal
  if (modalClose) {
    modalClose.addEventListener('click', () => {
      galleryModal.classList.add('hidden');
      document.body.style.overflow = '';
    });
  }
  if (galleryModal) {
    galleryModal.addEventListener('click', (e) => {
      if (e.target === galleryModal) {
        galleryModal.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  }

  // Search input
  if (gallerySearch) {
    let searchTimeout;
    gallerySearch.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        searchQuery = e.target.value.trim();
        visibleCount = 12;
        renderGallery();
      }, 250);
    });
  }

  // Category filter clicks
  if (categoryFilters) {
    categoryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      categoryFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.cat;
      visibleCount = 12;
      renderGallery();
    });
  }

  // Difficulty filter clicks
  if (difficultyFilters) {
    difficultyFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      difficultyFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDifficulty = btn.dataset.diff;
      visibleCount = 12;
      renderGallery();
    });
  }

  // Load more
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleCount += 12;
      renderGallery();
    });
  }

  // Initial render
  renderGallery();
});
