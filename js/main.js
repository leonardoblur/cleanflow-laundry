// CleanFlow Laundry - Main JavaScript

// ===================================
// Mobile Menu Toggle
// ===================================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// ===================================
// Time Slot Selection
// ===================================
const timeSlots = document.querySelectorAll('.time-slot');

timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
        // Remove active class from all slots
        timeSlots.forEach(s => s.classList.remove('active'));
        
        // Add active class to clicked slot
        slot.classList.add('active');
        
        // Add visual feedback
        slot.style.borderColor = '#0099FF';
        slot.style.backgroundColor = '#F5F5F5';
        
        // Reset other slots
        timeSlots.forEach(s => {
            if (s !== slot) {
                s.style.borderColor = '#E0E0E0';
                s.style.backgroundColor = '#FFFFFF';
            }
        });
    });
});

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Don't prevent default for just "#"
        if (href === '#') return;
        
        e.preventDefault();
        
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        }
    });
});

// ===================================
// Booking Form Submission
// ===================================
const bookingForm = document.querySelector('.booking-widget');
const bookNowBtn = bookingForm?.querySelector('.btn-block');

if (bookNowBtn) {
    bookNowBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const location = document.getElementById('location').value;
        const selectedSlot = document.querySelector('.time-slot.active');
        
        if (!selectedSlot) {
            alert('Please select a pickup time slot');
            return;
        }
        
        const time = selectedSlot.querySelector('.time').textContent;
        
        // Show confirmation (in real app, this would submit to server)
        alert(`Booking confirmed!\\n\\nLocation: ${location}\\nPickup Time: ${time}\\n\\nWe'll send you a confirmation email shortly.`);
        
        // Reset form
        timeSlots.forEach(s => {
            s.classList.remove('active');
            s.style.borderColor = '#E0E0E0';
            s.style.backgroundColor = '#FFFFFF';
        });
    });
}

// ===================================
// Scroll Animation for Elements
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.step-card, .price-card, .review-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// Navbar Scroll Effect
// ===================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// Review Cards Hover Effect
// ===================================
const reviewCards = document.querySelectorAll('.review-card');

reviewCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
        card.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    });
});

// ===================================
// Console Welcome Message
// ===================================
console.log('%c CleanFlow Laundry ', 'background: #0099FF; color: #FFFFFF; font-size: 20px; padding: 10px;');
console.log('%c Portfolio project by Criatto Digital ', 'background: #1E1E8F; color: #FFD700; font-size: 14px; padding: 5px;');
console.log('This is a demonstration website showcasing modern web design and development skills.');

