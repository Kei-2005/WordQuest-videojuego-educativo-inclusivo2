// ==================== ELEMENTOS DEL DOM ====================
const toggleBtns = document.querySelectorAll('.toggle-btn');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const successMessage = document.getElementById('success-message');
const successText = document.getElementById('success-text');

// ==================== TOGGLE ENTRE LOGIN Y REGISTRO ====================
toggleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const formType = btn.getAttribute('data-form');
    
    // Actualizar botones activos
    toggleBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Mostrar/ocultar formularios
    if (formType === 'login') {
      loginForm.classList.add('active');
      registerForm.classList.remove('active');
    } else {
      registerForm.classList.add('active');
      loginForm.classList.remove('active');
    }
  });
});

// ==================== TOGGLE PASSWORD ====================
function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  const type = input.type === 'password' ? 'text' : 'password';
  input.type = type;
}

// ==================== VALIDACIÓN DE EMAIL ====================
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// ==================== VALIDACIÓN DE CONTRASEÑA ====================
function validatePassword(password) {
  return password.length >= 8;
}

// ==================== MOSTRAR MENSAJE DE ÉXITO ====================
function showSuccessMessage(message, formType) {
  successText.textContent = message;
  successMessage.classList.add('show');
  
  setTimeout(() => {
    successMessage.classList.remove('show');
    // Redireccionar después de 2 segundos
    setTimeout(() => {
      window.location.href = 'landing_videojuego.html';
    }, 1500);
  }, 3000);
}

// ==================== MANEJO DEL FORMULARIO DE LOGIN ====================
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  
  // Validación
  if (!email || !password) {
    alert('Por favor completa todos los campos');
    return;
  }
  
  if (!validateEmail(email)) {
    alert('Por favor ingresa un correo electrónico válido');
    return;
  }
  
  if (!validatePassword(password)) {
    alert('La contraseña debe tener al menos 8 caracteres');
    return;
  }
  
  // Simulación de envío
  console.log('Iniciando sesión con:', { email, password });
  
  // Guardar datos en localStorage (simulación)
  localStorage.setItem('userEmail', email);
  localStorage.setItem('isLoggedIn', 'true');
  
  // Mostrar mensaje de éxito
  showSuccessMessage('¡Bienvenido de vuelta! Tu aventura te espera...', 'login');
  
  // Limpiar formulario
  loginForm.reset();
});

// ==================== MANEJO DEL FORMULARIO DE REGISTRO ====================
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;
  const confirm = document.getElementById('register-confirm').value;
  const age = document.querySelector('input[name="age"]').checked;
  const terms = document.querySelector('input[name="terms"]').checked;
  
  // Validación
  if (!name || !email || !password || !confirm) {
    alert('Por favor completa todos los campos');
    return;
  }
  
  if (!validateEmail(email)) {
    alert('Por favor ingresa un correo electrónico válido');
    return;
  }
  
  if (!validatePassword(password)) {
    alert('La contraseña debe tener al menos 8 caracteres');
    return;
  }
  
  if (password !== confirm) {
    alert('Las contraseñas no coinciden');
    return;
  }
  
  if (!age) {
    alert('Por favor confirma que tienes la edad requerida y permiso de tu tutor');
    return;
  }
  
  if (!terms) {
    alert('Por favor acepta los términos y condiciones');
    return;
  }
  
  // Simulación de envío
  console.log('Registrando usuario:', { name, email, password });
  
  // Guardar datos en localStorage (simulación)
  localStorage.setItem('userName', name);
  localStorage.setItem('userEmail', email);
  localStorage.setItem('isLoggedIn', 'true');
  
  // Mostrar mensaje de éxito
  showSuccessMessage('¡Cuenta creada exitosamente! Bienvenido a EnglishQuest...', 'register');
  
  // Limpiar formulario
  registerForm.reset();
});

// ==================== EVENTO: OLVIDE CONTRASEÑA ====================
document.querySelector('.forgot-password').addEventListener('click', (e) => {
  e.preventDefault();
  alert('Se enviará un link de recuperación a tu correo electrónico');
});

// ==================== EVENTOS: BOTONES SOCIALES ====================
document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const provider = btn.classList.contains('google') 
      ? 'Google' 
      : btn.classList.contains('facebook') 
      ? 'Facebook' 
      : 'Apple';
    alert(`Conectando con ${provider}...`);
  });
});

// ==================== ANIMACIONES AL CARGAR ====================
window.addEventListener('load', () => {
  // Agregar efecto de pulsación a elementos interactivos
  document.querySelectorAll('button, input').forEach(element => {
    element.addEventListener('mousedown', (e) => {
      const ripple = document.createElement('span');
      const rect = e.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
    });
  });
});

// ==================== VALIDACIÓN EN TIEMPO REAL ====================
const emailInputs = document.querySelectorAll('input[type="email"]');
emailInputs.forEach(input => {
  input.addEventListener('blur', () => {
    if (input.value && !validateEmail(input.value)) {
      input.style.borderColor = '#FF6B6B';
      input.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.3)';
    } else {
      input.style.borderColor = 'rgba(91, 79, 207, 0.3)';
      input.style.boxShadow = 'none';
    }
  });
});

const passwordInputs = document.querySelectorAll('input[type="password"]');
passwordInputs.forEach(input => {
  input.addEventListener('blur', () => {
    if (input.value && !validatePassword(input.value) && input.id !== 'register-confirm') {
      input.style.borderColor = '#FF6B6B';
      input.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.3)';
    } else {
      input.style.borderColor = 'rgba(91, 79, 207, 0.3)';
      input.style.boxShadow = 'none';
    }
  });
});

// ==================== VERIFICACIÓN DE CONTRASEÑA COINCIDENTE ====================
const confirmPassword = document.getElementById('register-confirm');
if (confirmPassword) {
  confirmPassword.addEventListener('blur', () => {
    const password = document.getElementById('register-password').value;
    if (confirmPassword.value && password !== confirmPassword.value) {
      confirmPassword.style.borderColor = '#FF6B6B';
      confirmPassword.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.3)';
    } else if (confirmPassword.value) {
      confirmPassword.style.borderColor = '#06D6A0';
      confirmPassword.style.boxShadow = '0 0 20px rgba(6, 214, 160, 0.3)';
    } else {
      confirmPassword.style.borderColor = 'rgba(91, 79, 207, 0.3)';
      confirmPassword.style.boxShadow = 'none';
    }
  });
}

// ==================== VERIFICAR SI USUARIO YA ESTÁ LOGUEADO ====================
window.addEventListener('load', () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const userName = localStorage.getItem('userName');
  
  if (isLoggedIn === 'true') {
    console.log('Usuario ya está logueado:', userName);
    // Aquí puedes redirigir a la página principal si lo deseas
    // window.location.href = 'landing_videojuego.html';
  }
});
