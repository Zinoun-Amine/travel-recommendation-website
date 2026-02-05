document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initNavigation();
    initSmoothScroll();
    console.log('Travel Explorer website loaded successfully!');
});


function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (validateForm(name, email, message)) {
                console.log('Form submitted with the following data:');
                console.log('Name:', name);
                console.log('Email:', email);
                console.log('Subject:', subject);
                console.log('Message:', message);

                if (successMessage) {
                    successMessage.classList.add('show');
                }

                contactForm.reset();
                
                setTimeout(function() {
                    if (successMessage) {
                        successMessage.classList.remove('show');
                    }
                }, 5000);
                
                alert('Thank you for your message, ' + name + '! We will contact you at ' + email + ' soon.');
            }
        });
    }
}


function validateForm(name, email, message) {
    if (name === '' || email === '' || message === '') {
        alert('Please fill in all required fields.');
        return false;
    }
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (message.length < 10) {
        alert('Please enter a message with at least 10 characters.');
        return false;
    }
    
    return true;
}

function initNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function getRecommendation(type) {
    const recommendations = {
        beach: [
            {
                name: 'Maldives',
                description: 'Pristine white sand beaches and crystal-clear waters',
                bestTime: 'November to April'
            },
            {
                name: 'Bora Bora',
                description: 'Iconic overwater bungalows and vibrant coral reefs',
                bestTime: 'May to October'
            }
        ],
        temple: [
            {
                name: 'Angkor Wat, Cambodia',
                description: 'The largest religious monument in the world',
                bestTime: 'November to February'
            },
            {
                name: 'Kinkaku-ji, Japan',
                description: 'The stunning Golden Pavilion in Kyoto',
                bestTime: 'March to May'
            }
        ],
        country: [
            {
                name: 'Switzerland',
                description: 'Majestic Alps and pristine lakes',
                bestTime: 'June to September'
            },
            {
                name: 'Iceland',
                description: 'Land of fire and ice with Northern Lights',
                bestTime: 'September to March'
            }
        ]
    };
    
    return recommendations[type] || [];
}

function showTravelTip() {
    const tips = [
        'Always carry a copy of your passport and important documents.',
        'Learn basic phrases in the local language - it goes a long way!',
        'Pack light and bring versatile clothing items.',
        'Research local customs and traditions before visiting.',
        'Keep emergency contacts saved in your phone.',
        'Try local cuisine for an authentic experience.',
        'Book accommodations in advance during peak seasons.',
        'Stay hydrated and protect yourself from the sun.'
    ];
    
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    alert('💡 Travel Tip: ' + randomTip);
}

window.getRecommendation = getRecommendation;
window.showTravelTip = showTravelTip;
