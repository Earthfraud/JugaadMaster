// ===== JUGAAD MASTER — AUTH LOGIC =====
document.addEventListener('DOMContentLoaded', () => {

  // ===== PARTICLE BACKGROUND =====
  const canvas = document.getElementById('auth-canvas');
  const ctx = canvas.getContext('2d');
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
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.35 + 0.05;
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

  for (let i = 0; i < 50; i++) particles.push(new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 217, 245, ${0.04 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ===== DOM ELEMENTS =====
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const tabIndicator = document.getElementById('tab-indicator');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const forgotForm = document.getElementById('forgot-form');
  const forgotPasswordLink = document.getElementById('forgot-password-link');
  const backToLogin = document.getElementById('back-to-login');

  // ===== TAB SWITCHING =====
  function showForm(formName) {
    loginForm.classList.toggle('hidden', formName !== 'login');
    registerForm.classList.toggle('hidden', formName !== 'register');
    forgotForm.classList.toggle('hidden', formName !== 'forgot');

    if (formName === 'login') {
      tabLogin.classList.add('active');
      tabRegister.classList.remove('active');
      tabIndicator.classList.remove('right');
    } else if (formName === 'register') {
      tabRegister.classList.add('active');
      tabLogin.classList.remove('active');
      tabIndicator.classList.add('right');
    }
    // For forgot, keep tabs as-is but hide tab bar visually? No, keep it visible.
  }

  tabLogin.addEventListener('click', () => showForm('login'));
  tabRegister.addEventListener('click', () => showForm('register'));
  forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    showForm('forgot');
  });
  backToLogin.addEventListener('click', () => showForm('login'));

  // ===== TOGGLE PASSWORD VISIBILITY =====
  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      const isPassword = target.type === 'password';
      target.type = isPassword ? 'text' : 'password';
      btn.innerHTML = isPassword
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="m1 1 22 22"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    });
  });

  // ===== PASSWORD STRENGTH =====
  const regPassword = document.getElementById('register-password');
  const strengthFill = document.getElementById('strength-fill');
  const strengthText = document.getElementById('strength-text');

  regPassword.addEventListener('input', () => {
    const val = regPassword.value;
    let score = 0;
    if (val.length >= 6) score++;
    if (val.length >= 10) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    const percent = (score / 5) * 100;
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'];
    const colors = ['', '#ef4444', '#f59e0b', '#f59e0b', '#00f5a0', '#00d9f5'];

    strengthFill.style.width = `${percent}%`;
    strengthFill.style.background = colors[score] || '#64748b';
    strengthText.textContent = labels[score] || '';
    strengthText.style.color = colors[score] || '#64748b';
  });

  // ===== TOAST NOTIFICATIONS =====
  const toast = document.getElementById('auth-toast');
  const toastIcon = document.getElementById('toast-icon');
  const toastMessage = document.getElementById('toast-message');
  let toastTimer;

  function showToast(message, type = 'info') {
    clearTimeout(toastTimer);
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    toastIcon.textContent = icons[type] || 'ℹ️';
    toastMessage.textContent = message;
    toast.className = `auth-toast ${type}`;
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 4000);
  }

  // ===== LOADING STATE =====
  function setLoading(btn, loading) {
    const content = btn.querySelector('.btn-content');
    const loader = btn.querySelector('.btn-loader');
    if (loading) {
      content.classList.add('hidden');
      loader.classList.remove('hidden');
      btn.disabled = true;
    } else {
      content.classList.remove('hidden');
      loader.classList.add('hidden');
      btn.disabled = false;
    }
  }

  // ===== FIREBASE AUTH — REGISTER =====
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;
    const submitBtn = document.getElementById('register-btn');

    if (password !== confirm) {
      showToast('Passwords do not match', 'error');
      document.getElementById('register-confirm').classList.add('error');
      return;
    }

    setLoading(submitBtn, true);

    try {
      const cred = await auth.createUserWithEmailAndPassword(email, password);
      // Update display name
      await cred.user.updateProfile({ displayName: name });
      showToast(`Welcome, ${name}! 🎉`, 'success');
      // Redirect after short delay
      setTimeout(() => { window.location.href = 'index.html'; }, 1200);
    } catch (err) {
      console.error('Register error:', err);
      const messages = {
        'auth/email-already-in-use': 'This email is already registered. Try signing in instead.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/weak-password': 'Password should be at least 6 characters.',
        'auth/operation-not-allowed': 'Email/password registration is not enabled. Enable it in Firebase Console.',
      };
      showToast(messages[err.code] || err.message, 'error');
    } finally {
      setLoading(submitBtn, false);
    }
  });

  // ===== FIREBASE AUTH — LOGIN =====
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const submitBtn = document.getElementById('login-btn');

    setLoading(submitBtn, true);

    try {
      const cred = await auth.signInWithEmailAndPassword(email, password);
      const name = cred.user.displayName || cred.user.email;
      showToast(`Welcome back, ${name}! ✨`, 'success');
      setTimeout(() => { window.location.href = 'index.html'; }, 1000);
    } catch (err) {
      console.error('Login error:', err);
      const messages = {
        'auth/user-not-found': 'No account found with this email.',
        'auth/wrong-password': 'Incorrect password. Try again.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/too-many-requests': 'Too many failed attempts. Try again later.',
        'auth/invalid-credential': 'Invalid email or password. Please try again.',
      };
      showToast(messages[err.code] || err.message, 'error');
    } finally {
      setLoading(submitBtn, false);
    }
  });

  // ===== FIREBASE AUTH — GOOGLE SIGN IN =====
  function googleSignIn() {
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider)
      .then((result) => {
        const name = result.user.displayName || result.user.email;
        showToast(`Welcome, ${name}! 🚀`, 'success');
        setTimeout(() => { window.location.href = 'index.html'; }, 1000);
      })
      .catch((err) => {
        console.error('Google sign-in error:', err);
        if (err.code === 'auth/popup-closed-by-user') {
          showToast('Sign-in cancelled', 'info');
        } else {
          showToast(err.message, 'error');
        }
      });
  }

  document.getElementById('google-login-btn').addEventListener('click', googleSignIn);
  document.getElementById('google-register-btn').addEventListener('click', googleSignIn);

  // ===== FIREBASE AUTH — FORGOT PASSWORD =====
  forgotForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('forgot-email').value.trim();
    const submitBtn = document.getElementById('forgot-btn');

    setLoading(submitBtn, true);

    try {
      await auth.sendPasswordResetEmail(email);
      showToast('Password reset link sent! Check your inbox.', 'success');
      setTimeout(() => showForm('login'), 2000);
    } catch (err) {
      console.error('Forgot password error:', err);
      const messages = {
        'auth/user-not-found': 'No account found with this email.',
        'auth/invalid-email': 'Please enter a valid email address.',
      };
      showToast(messages[err.code] || err.message, 'error');
    } finally {
      setLoading(submitBtn, false);
    }
  });

  // ===== AUTH STATE CHECK =====
  // If user is already logged in, redirect to main app
  auth.onAuthStateChanged((user) => {
    if (user) {
      // User is signed in, redirect to main app
      window.location.href = 'index.html';
    }
  });

  // Remove error class on input
  document.querySelectorAll('.input-group input').forEach(input => {
    input.addEventListener('input', () => input.classList.remove('error'));
  });
});
