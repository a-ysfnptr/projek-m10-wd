// Security Functions untuk Website Hotel

// XSS Protection - Sanitize Input
function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

// Validate Email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate Phone Number (Indonesia)
function validatePhone(phone) {
    const re = /^(\+62|62|0)[0-9]{9,12}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// Validate Date (Check-in harus setelah hari ini)
function validateCheckInDate(dateString) {
    const checkIn = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return checkIn >= today;
}

// Validate Check-out (harus setelah check-in)
function validateCheckOutDate(checkIn, checkOut) {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    return checkOutDate > checkInDate;
}

// Session Management
const SessionManager = {
    setSession: (userType, userData) => {
        const session = {
            userType,
            userData,
            timestamp: Date.now(),
            expiresIn: 3600000 // 1 hour
        };
        localStorage.setItem('hotelSession', JSON.stringify(session));
    },
    
    getSession: () => {
        const session = localStorage.getItem('hotelSession');
        if (!session) return null;
        
        const sessionData = JSON.parse(session);
        const now = Date.now();
        
        // Check if session expired
        if (now - sessionData.timestamp > sessionData.expiresIn) {
            SessionManager.clearSession();
            return null;
        }
        
        return sessionData;
    },
    
    clearSession: () => {
        localStorage.removeItem('hotelSession');
    },
    
    isAdmin: () => {
        const session = SessionManager.getSession();
        return session && session.userType === 'admin';
    },
    
    isCustomer: () => {
        const session = SessionManager.getSession();
        return session && session.userType === 'customer';
    }
};

// CSRF Token Management
const CSRFManager = {
    generateToken: () => {
        const token = Math.random().toString(36).substring(2) + Date.now().toString(36);
        sessionStorage.setItem('csrfToken', token);
        return token;
    },
    
    getToken: () => {
        return sessionStorage.getItem('csrfToken');
    },
    
    validateToken: (token) => {
        return token === CSRFManager.getToken();
    }
};

// Form Validation Helper
function validateBookingForm(formData) {
    const errors = [];
    
    if (!formData.customerName || formData.customerName.trim().length < 3) {
        errors.push('Nama harus minimal 3 karakter');
    }
    
    if (!validateEmail(formData.customerEmail)) {
        errors.push('Email tidak valid');
    }
    
    if (!validatePhone(formData.customerPhone)) {
        errors.push('Nomor telepon tidak valid');
    }
    
    if (!validateCheckInDate(formData.checkIn)) {
        errors.push('Tanggal check-in harus hari ini atau setelahnya');
    }
    
    if (!validateCheckOutDate(formData.checkIn, formData.checkOut)) {
        errors.push('Tanggal check-out harus setelah check-in');
    }
    
    if (!formData.roomId) {
        errors.push('Pilih jenis kamar');
    }
    
    if (!formData.guests || formData.guests < 1) {
        errors.push('Jumlah tamu minimal 1 orang');
    }
    
    return errors;
}

// Password Strength Checker
function checkPasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    return {
        score: strength,
        label: strength < 2 ? 'Lemah' : strength < 4 ? 'Sedang' : 'Kuat'
    };
}

// Simple Hash Function (untuk demo)
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString(36);
}

// Input Sanitization untuk Display
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}