// Authentication utilities for Luxe Threads
const API_URL = 'http://localhost:3000';

// Check if user is logged in
function isLoggedIn() {
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) return false;
  
  const userData = JSON.parse(currentUser);
  const loginTime = new Date(userData.loginTime);
  const now = new Date();
  const timeDiff = (now - loginTime) / (1000 * 60 * 60); // hours
  
  // Session expires after 24 hours
  if (timeDiff >= 24) {
    localStorage.removeItem('currentUser');
    return false;
  }
  
  return userData;
}

// Login function
async function login(email, password) {
  try {
    // Check localStorage for user credentials
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.pass === password);
    
    if (user) {
      // Save session
      const sessionData = {
        email: user.email,
        id: user.id,
        loginTime: new Date().toISOString()
      };
      localStorage.setItem('currentUser', JSON.stringify(sessionData));
      return { success: true, user: sessionData };
    } else {
      return { success: false, error: 'Credenciales incorrectas' };
    }
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: 'Error al iniciar sesión' };
  }
}

// Register function
async function register(email, password) {
  try {
    // Check if user already exists
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Este correo ya está registrado' };
    }
    
    // Create user in backend (Supabase)
    const userData = {
      full_name: email.split('@')[0],
      email: email,
      numero: '',
      direccion: '',
      preferencia_estilo: '',
      preferencia_color: '',
      preferencia_marca: '',
      medida_1: null,
      medida_2: null,
      medida_3: null,
      medida_4: null
    };
    
    const response = await fetch(`${API_URL}/usuarios`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    
    const result = await response.json();
    
    if (response.ok) {
      // Save to localStorage
      users.push({ email, pass: password, id: result.id });
      localStorage.setItem('users', JSON.stringify(users));
      
      return { success: true, id: result.id };
    } else {
      throw new Error(result.error || 'Error al registrar usuario');
    }
    
  } catch (error) {
    console.error('Register error:', error);
    return { success: false, error: 'Error al registrar usuario' };
  }
}

// Logout function
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

// Show user info in UI
function showUserInfo() {
  const user = isLoggedIn();
  if (user && user.email) {
    // Update user avatar with email initial
    const avatar = document.querySelector('[style*="background-image"]');
    if (avatar) {
      const initial = user.email.charAt(0).toUpperCase();
      avatar.style.backgroundImage = 'none';
      avatar.style.backgroundColor = '#22262a';
      avatar.style.color = 'white';
      avatar.style.display = 'flex';
      avatar.style.alignItems = 'center';
      avatar.style.justifyContent = 'center';
      avatar.style.fontSize = '14px';
      avatar.style.fontWeight = 'bold';
      avatar.innerHTML = initial;
      avatar.title = user.email;
      
      // Add click to logout
      avatar.style.cursor = 'pointer';
      avatar.addEventListener('click', function() {
        if (confirm('¿Deseas cerrar sesión?')) {
          logout();
        }
      });
    }
    
    return true;
  }
  return false;
}

// Show login prompt for non-logged users
function showLoginPrompt() {
  if (!isLoggedIn()) {
    const loginPrompt = document.createElement('div');
    loginPrompt.className = 'fixed top-0 left-0 w-full bg-blue-100 border-b border-blue-400 text-blue-700 px-4 py-3 text-center z-50';
    loginPrompt.innerHTML = `
      <span>Para una mejor experiencia, </span>
      <a href="login.html" class="font-semibold underline hover:text-blue-900">inicia sesión</a>
      <span> o </span>
      <a href="register.html" class="font-semibold underline hover:text-blue-900">regístrate</a>
      <button onclick="this.parentElement.remove()" class="ml-4 text-blue-900 hover:text-blue-700">&times;</button>
    `;
    document.body.insertBefore(loginPrompt, document.body.firstChild);
  }
}

// Check authentication and redirect if needed
function requireAuth(redirectTo = 'login.html') {
  if (!isLoggedIn()) {
    alert('Necesitas iniciar sesión para acceder a esta página');
    window.location.href = redirectTo;
    return false;
  }
  return true;
}
