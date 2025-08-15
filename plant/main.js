// Cart functionality
let cartItems = [];
const cartCounter = document.querySelector('.fa-shopping-cart + span');

// Add to Cart functionality
document.addEventListener('DOMContentLoaded', () => {
    // Initialize cart from localStorage if available
    cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    updateCartCounter();

    // Add click handlers to all "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.plant-card button');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });

    // Mobile menu toggle
    const menuButton = document.querySelector('.fa-bars').parentElement;
    const mobileMenu = document.querySelector('.md\\:flex');
    
    menuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex');
        mobileMenu.classList.toggle('flex-col');
        mobileMenu.classList.toggle('absolute');
        mobileMenu.classList.toggle('top-full');
        mobileMenu.classList.toggle('left-0');
        mobileMenu.classList.toggle('w-full');
        mobileMenu.classList.toggle('bg-white');
        mobileMenu.classList.toggle('border-b');
        mobileMenu.classList.toggle('border-gray-100');
        mobileMenu.classList.toggle('p-4');
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (!mobileMenu.classList.contains('hidden')) {
                    menuButton.click();
                }
            }
        });
    });

    // Form submission
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
});

// Handle Add to Cart
function handleAddToCart(e) {
    const card = e.target.closest('.plant-card');
    const plantName = card.querySelector('h3').textContent;
    const price = card.querySelector('.text-xl.font-bold').textContent;
    
    const item = {
        id: Date.now(),
        name: plantName,
        price: price,
        quantity: 1
    };

    cartItems.push(item);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCounter();
    
    // Show success message
    showNotification(`${plantName} added to cart!`);
}

// Update cart counter
function updateCartCounter() {
    cartCounter.textContent = cartItems.length;
    if (cartItems.length > 0) {
        cartCounter.classList.add('animate-pulse');
        setTimeout(() => cartCounter.classList.remove('animate-pulse'), 1000);
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-500 translate-y-20 opacity-0';
    notification.textContent = message;
    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => {
        notification.classList.remove('translate-y-20', 'opacity-0');
    }, 100);

    // Remove notification
    setTimeout(() => {
        notification.classList.add('translate-y-20', 'opacity-0');
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: e.target.name.value,
        email: e.target.email.value,
        message: e.target.message.value
    };

    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
        showNotification('Please fill in all fields');
        return;
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showNotification('Please enter a valid email address');
        return;
    }

    // Simulate form submission
    showNotification('Message sent successfully!');
    e.target.reset();
}

// Intersection Observer for scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
    });
}, {
    threshold: 0.1
});

// Observe all sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    section.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
    observer.observe(section);
});
