// Navbar dropdown functionality
document.addEventListener('DOMContentLoaded', function() {
    const dessertsLink = document.getElementById('dessertsLink');
    const dessertsDropdown = document.getElementById('dessertsDropdown');

    if (dessertsLink && dessertsDropdown) {
        dessertsLink.addEventListener('click', function(e) {
            e.preventDefault();
            dessertsDropdown.classList.toggle('show');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!dessertsLink.contains(e.target) && !dessertsDropdown.contains(e.target)) {
                dessertsDropdown.classList.remove('show');
            }
        });
    }

    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchOverlay = document.getElementById('searchOverlay');

    if (searchBtn && searchOverlay) {
        searchBtn.addEventListener('click', function() {
            searchOverlay.classList.add('show');
        });

        searchOverlay.addEventListener('click', function(e) {
            if (e.target === searchOverlay) {
                searchOverlay.classList.remove('show');
            }
        });
    }

    // Login modal functionality
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.getElementById('closeModal');

    if (loginBtn && loginModal) {
        loginBtn.addEventListener('click', function() {
            loginModal.classList.add('show');
        });
    }

    if (closeModal && loginModal) {
        closeModal.addEventListener('click', function() {
            loginModal.classList.remove('show');
        });

        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                loginModal.classList.remove('show');
            }
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                name: document.getElementById('name').value,
                mobile: document.getElementById('mobile').value,
                email: document.getElementById('email').value,
                city: document.getElementById('city').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            // Validate form
            if (!formData.name || !formData.mobile || !formData.email || !formData.city || !formData.subject || !formData.message) {
                alert('Please fill in all required fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Mobile validation (Indian format)
            const mobileRegex = /^[6-9]\d{9}$/;
            if (!mobileRegex.test(formData.mobile.replace(/\D/g, ''))) {
                alert('Please enter a valid 10-digit mobile number.');
                return;
            }

            // Here you would typically send the data to a server
            // For now, we'll just show a success message
            alert('Thank you for contacting us! We will get back to you soon.');
            contactForm.reset();
        });
    }
});

