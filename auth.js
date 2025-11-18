/* Authentication System for CoinChangePro
   Features:
   - Login/Signup with email or mobile
   - Form validation
   - LocalStorage for demo persistence
   - Session management
*/

(function(){
  
  // Validate if input is email or mobile
  function validateIdentifier(input){
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobilePattern = /^[0-9]{10}$/;
    
    if(emailPattern.test(input)){
      return { type: 'email', valid: true };
    } else if(mobilePattern.test(input)){
      return { type: 'mobile', valid: true };
    }
    return { type: null, valid: false };
  }

  // Handle login
  window.handleLogin = function(e){
    e.preventDefault();
    
    const identifier = document.getElementById('loginIdentifier').value.trim();
    const password = document.getElementById('loginPassword').value;

    // Validate identifier
    const validation = validateIdentifier(identifier);
    if(!validation.valid){
      showMessage('Please enter a valid email or 10-digit mobile number', 'error');
      return;
    }

    // Get stored users
    const users = JSON.parse(localStorage.getItem('coinchange_users') || '[]');
    const user = users.find(u => 
      (u.email === identifier || u.mobile === identifier) && u.password === password
    );

    if(user){
      // Success - store session
      localStorage.setItem('coinchange_user', JSON.stringify({
        name: user.name,
        email: user.email,
        mobile: user.mobile
      }));
      
      showMessage('Login successful! Redirecting...', 'success');
      setTimeout(()=> window.location.href = 'index.html', 1000);
    } else {
      showMessage('Invalid credentials. Please try again.', 'error');
    }
  };

  // Handle signup
  window.handleSignup = function(e){
    e.preventDefault();
    
    const name = document.getElementById('signupName').value.trim();
    const identifier = document.getElementById('signupIdentifier').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    // Validate name
    if(name.length < 2){
      showMessage('Please enter your full name', 'error');
      return;
    }

    // Validate identifier
    const validation = validateIdentifier(identifier);
    if(!validation.valid){
      showMessage('Please enter a valid email or 10-digit mobile number', 'error');
      return;
    }

    // Validate passwords
    if(password.length < 6){
      showMessage('Password must be at least 6 characters', 'error');
      return;
    }

    if(password !== confirmPassword){
      showMessage('Passwords do not match', 'error');
      return;
    }

    // Prepare user data
    let email = '', mobile = '';
    if(validation.type === 'email'){
      email = identifier;
    } else {
      mobile = identifier;
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('coinchange_users') || '[]');
    const exists = users.find(u => u.email === email || u.mobile === mobile);
    
    if(exists){
      showMessage('Account already exists! Please login.', 'error');
      return;
    }

    // Create new user
    const newUser = { name, email, mobile, password };
    users.push(newUser);
    localStorage.setItem('coinchange_users', JSON.stringify(users));
    
    // Auto login
    localStorage.setItem('coinchange_user', JSON.stringify({ name, email, mobile }));
    
    showMessage('Account created successfully! Redirecting...', 'success');
    setTimeout(()=> window.location.href = 'index.html', 1000);
  };

  // Show message
  function showMessage(text, type){
    // Remove existing messages
    const existing = document.querySelector('.auth-message');
    if(existing) existing.remove();
    
    const msg = document.createElement('div');
    msg.className = `auth-message ${type}`;
    msg.textContent = text;
    
    const container = document.querySelector('.auth-container');
    if(container){
      const header = container.querySelector('.auth-header');
      if(header){
        header.insertAdjacentElement('afterend', msg);
      }
    }
    
    setTimeout(()=> msg.remove(), 4000);
  }

  // Check if user is already logged in
  function checkAuth(){
    const user = localStorage.getItem('coinchange_user');
    return user ? JSON.parse(user) : null;
  }

  // Protect pages - redirect to landing if not logged in
  function protectPage(){
    const protectedPages = ['index.html', 'greedy.html', 'dp.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if(protectedPages.includes(currentPage)){
      const user = checkAuth();
      if(!user){
        window.location.href = 'landing.html';
      } else {
        addLogoutButton(user);
      }
    }
  }

  // Redirect to app if already logged in (from landing/login/signup)
  function redirectIfLoggedIn(){
    const publicPages = ['landing.html', 'login.html', 'signup.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if(publicPages.includes(currentPage)){
      const user = checkAuth();
      if(user){
        window.location.href = 'index.html';
      }
    }
  }

  // Add logout button to protected pages
  function addLogoutButton(user){
    if(document.querySelector('.user-info')) return;
    
    const header = document.querySelector('header');
    if(!header) return;
    
    const userInfo = document.createElement('div');
    userInfo.className = 'user-info';
    userInfo.innerHTML = `
      <span class="user-name">Welcome, ${user.name}</span>
      <button class="logout-btn" onclick="logout()">Logout</button>
    `;
    header.insertBefore(userInfo, header.firstChild);
  }

  // Logout
  window.logout = function(){
    localStorage.removeItem('coinchange_user');
    window.location.href = 'landing.html';
  };

  // Initialize
  document.addEventListener('DOMContentLoaded', ()=>{
    redirectIfLoggedIn();
    protectPage();
  });

})();
