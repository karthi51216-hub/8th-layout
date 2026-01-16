// Hero Image Animation
let currentHeroImage = 1;
const heroImage1 = document.getElementById('heroImage1');
const heroImage2 = document.getElementById('heroImage2');
const heroImage3 = document.getElementById('heroImage3');

function animateHeroImages() {
    setInterval(() => {
        if (currentHeroImage === 1) {
            heroImage1.classList.remove('active');
            heroImage2.classList.add('active');
            currentHeroImage = 2;
        } else if (currentHeroImage === 2) {
            heroImage2.classList.remove('active');
            heroImage3.classList.add('active');
            currentHeroImage = 3;
        } else {
            heroImage3.classList.remove('active');
            heroImage1.classList.add('active');
            currentHeroImage = 1;
        }
    }, 3000); // Change image every 3 seconds
}

// Testimonial Animation
let currentTestimonial = 1;
const testimonial1 = document.getElementById('testimonial1');
const testimonial2 = document.getElementById('testimonial2');
const testimonial3 = document.getElementById('testimonial3');

function animateTestimonials() {
    setInterval(() => {
        if (currentTestimonial === 1) {
            testimonial1.classList.remove('active');
            testimonial2.classList.add('active');
            currentTestimonial = 2;
        } else if (currentTestimonial === 2) {
            testimonial2.classList.remove('active');
            testimonial3.classList.add('active');
            currentTestimonial = 3;
        } else {
            testimonial3.classList.remove('active');
            testimonial1.classList.add('active');
            currentTestimonial = 1;
        }
    }, 4000); // Change testimonial every 4 seconds
}

// Start animations when page loads
window.addEventListener('DOMContentLoaded', () => {
    animateHeroImages();
    animateTestimonials();
});


// Desserts Dropdown Toggle
const dessertsLink = document.getElementById('dessertsLink');
const dessertsDropdown = document.getElementById('dessertsDropdown');

dessertsLink.addEventListener('click', (e) => {
    e.preventDefault();
    dessertsDropdown.classList.toggle('show');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!dessertsLink.contains(e.target) && !dessertsDropdown.contains(e.target)) {
        dessertsDropdown.classList.remove('show');
    }
});

// Search Overlay Toggle
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');

searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    searchOverlay.classList.toggle('show');
});

// Close search overlay when clicking outside
searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
        searchOverlay.classList.remove('show');
    }
});

// Login Modal Toggle
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeModal = document.getElementById('closeModal');

loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('show');
});

closeModal.addEventListener('click', () => {
    loginModal.classList.remove('show');
});

// Close modal when clicking outside
loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('show');
    }
});

// Get OTP Button Handler
const getOtpBtn = document.getElementById('getOtpBtn');

getOtpBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Show success alert
    alert('Login Successful!');
    
    // Close modal
    loginModal.classList.remove('show');
    
    // Redirect to home page (refresh current page)
    window.location.href = 'index.html';
});




