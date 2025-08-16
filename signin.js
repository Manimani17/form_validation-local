class SignInForm {
    constructor() {
        this.form = document.getElementById('signinForm');
        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        this.email = document.getElementById('signinEmail');
        this.password = document.getElementById('signinPassword');
        
        this.emailError = document.getElementById('signinEmailError');
        this.passwordError = document.getElementById('signinPasswordError');
        
        this.signinStatus = document.getElementById('signinStatus');
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        this.email.addEventListener('input', () => this.validateEmail());
        this.password.addEventListener('input', () => this.validatePassword());
    }

    validateEmail() {
        const value = this.email.value.trim();
        const error = this.emailError;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (value.length === 0) {
            this.showError(error, 'Email is required');
            return false;
        } else if (!emailRegex.test(value)) {
            this.showError(error, 'Please enter a valid email address');
            return false;
        } else {
            this.hideError(error);
            return true;
        }
    }

    validatePassword() {
        const value = this.password.value;
        const error = this.passwordError;
        
        if (value.length === 0) {
            this.showError(error, 'Password is required');
            return false;
        } else {
            this.hideError(error);
            return true;
        }
    }

    showError(element, message) {
        element.textContent = message;
        element.style.display = 'block';
        element.previousElementSibling?.classList.add('error');
    }

    hideError(element) {
        element.style.display = 'none';
        element.previousElementSibling?.classList.remove('error');
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const isEmailValid = this.validateEmail();
        const isPasswordValid = this.validatePassword();
        
        if (isEmailValid && isPasswordValid) {
            this.signInUser();
        }
    }

    signInUser() {
        const email = this.email.value.trim();
        const password = this.password.value;
        
        const storedData = localStorage.getItem('registrationData');
        
        if (!storedData) {
            this.showSignInStatus('No registered users found. Please register first.', 'error');
            return;
        }
        
        const users = JSON.parse(storedData);
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.showSignInStatus(`Welcome back, ${user.firstName} ${user.lastName}! Sign in successful.`, 'success');
            this.form.reset();
            
            setTimeout(() => {
                alert(`Welcome back, ${user.firstName}! You have successfully signed in.`);
            }, 100);
        } else {
            this.showSignInStatus('Invalid email or password. Please try again.', 'error');
        }
    }

    showSignInStatus(message, type) {
        const status = this.signinStatus;
        status.innerHTML = `<p style="color: ${type === 'success' ? '#28a745' : '#dc3545'};">${message}</p>`;
    }
}

function clearSigninForm() {
    document.getElementById('signinForm').reset();
    
    document.querySelectorAll('.error-message').forEach(error => {
        error.style.display = 'none';
    });
    
    document.getElementById('signinStatus').innerHTML = '';
}

function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const toggleBtn = field.nextElementSibling;
    
    const eyeOpenSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
    </svg>`;

    const eyeClosedSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.79 21.79 0 0 1 5.06-6.94"/>
        <path d="M1 1l22 22"/>
        <path d="M9.53 9.53a3 3 0 0 0 4.24 4.24"/>
    </svg>`;

    if (field.type === 'password') {
        field.type = 'text';
        toggleBtn.innerHTML = eyeClosedSVG;
    } else {
        field.type = 'password';
        toggleBtn.innerHTML = eyeOpenSVG;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new SignInForm();
});
