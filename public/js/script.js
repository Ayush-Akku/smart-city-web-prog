document.addEventListener('DOMContentLoaded', () => {
    
    // --- 🟢 NEW: Toast Notification Function 🟢 ---
    function showToast(message) {
        const toastContainer = document.getElementById('toast-notification');
        
        // Create the message element
        const toastMessage = document.createElement('div');
        toastMessage.classList.add('toast-message');
        toastMessage.textContent = message;

        // Clear existing toasts and inject the new one
        toastContainer.innerHTML = '';
        toastContainer.appendChild(toastMessage);

        // Show the toast (applies CSS class for slide-in animation)
        setTimeout(() => {
            toastMessage.classList.add('toast-show');
        }, 100);

        // Hide the toast after 4 seconds
        setTimeout(() => {
            toastMessage.classList.remove('toast-show');
            // Remove from DOM completely after fade out (1 second)
            setTimeout(() => {
                toastContainer.innerHTML = '';
            }, 1000);
        }, 4000);
    }
    // ---------------------------------------

    // --- Utility Functions for Dynamic Styling and Interactivity ---

    function applyFlashEffect(elementId) {
        const element = document.getElementById(elementId).closest('.data-card');
        if (!element) return;
        
        element.classList.remove('data-flash'); 
        void element.offsetWidth; 
        element.classList.add('data-flash');
        
        setTimeout(() => {
            element.classList.remove('data-flash');
        }, 600); 
    }

    function getTrafficBadge(congestion) {
        if (congestion < 30) return { status: 'Light Traffic', bg: '#dcfce7', color: '#166534' };
        if (congestion < 60) return { status: 'Moderate Traffic', bg: '#fef3c7', color: '#92400e' };
        return { status: 'High Congestion', bg: '#fee2e2', color: '#991b1b' };
    }

    function getAqiBadge(aqi) {
        if (aqi <= 50) return { status: 'Good', statusIcon: '✓', bg: '#dcfce7', color: '#166534' };
        if (aqi <= 100) return { status: 'Moderate', statusIcon: '📈', bg: '#fef3c7', color: '#92400e' };
        return { status: 'Unhealthy', statusIcon: '🔴', bg: '#fee2e2', color: '#991b1b' };
    }

    // --- Core JSON Data Structure (Mock Data) ---
    
    const mockLiveData = {
        weather: {
            temp: 26.1, 
            humidity: 65,
            condition: 'Partly Cloudy',
        },
        traffic: {
            congestion: 68,
            avgSpeed: 31,
        },
        airQuality: {
            aqi: 72,
            pm25: 28.7,
        },
        energy: {
            consumption: 186,
            solar: 42,
            status: 'Optimal',
            bg: '#dcfce7', 
            color: '#166534'
        }
    };

    function updateLiveData(data) {
        // Weather
        document.getElementById('temp').textContent = `${data.weather.temp.toFixed(1)}°C`;
        document.getElementById('humidity').textContent = `${data.weather.humidity}%`;
        const weatherBadge = document.getElementById('weatherBadge');
        weatherBadge.textContent = data.weather.condition;
        if (data.weather.condition.includes('Rain')) {
            weatherBadge.style.background = '#e0f2fe'; weatherBadge.style.color = '#075985';
        } else {
            weatherBadge.style.background = '#dbeafe'; weatherBadge.style.color = '#1e40af';
        }
        applyFlashEffect('temp'); 

        // Traffic
        const trafficMetrics = getTrafficBadge(data.traffic.congestion);
        document.getElementById('congestion').textContent = `${data.traffic.congestion}%`;
        document.getElementById('avgSpeedData').textContent = `${data.traffic.avgSpeed} km/h`;
        document.getElementById('congestionBar').style.width = `${data.traffic.congestion}%`;
        const trafficBadge = document.getElementById('trafficBadge');
        trafficBadge.textContent = trafficMetrics.status;
        trafficBadge.style.background = trafficMetrics.bg;
        trafficBadge.style.color = trafficMetrics.color;
        document.getElementById('avgSpeed').textContent = data.traffic.avgSpeed;
        applyFlashEffect('congestion'); 

        // Air Quality
        const aqiMetrics = getAqiBadge(data.airQuality.aqi);
        document.getElementById('aqi').textContent = `${data.airQuality.aqi} ${aqiMetrics.statusIcon || ''}`;
        document.getElementById('pm25').textContent = `${data.airQuality.pm25.toFixed(1)} μg/m³`;
        const aqiBadge = document.getElementById('aqiBadge');
        aqiBadge.textContent = aqiMetrics.status;
        aqiBadge.style.background = aqiMetrics.bg;
        aqiBadge.style.color = aqiMetrics.color;
        applyFlashEffect('aqi'); 

        // Energy
        document.getElementById('consumption').textContent = `${data.energy.consumption} MW`;
        document.getElementById('solar').textContent = `${data.energy.solar}%`;
        const energyBadge = document.getElementById('energyBadge');
        energyBadge.textContent = data.energy.status;
        energyBadge.style.background = data.energy.bg;
        energyBadge.style.color = data.energy.color;
        applyFlashEffect('consumption'); 

        // Timestamp
        const now = new Date();
        document.getElementById('lastUpdated').textContent = `Last updated: ${now.toLocaleTimeString()}`;
    }

    function fetchAndApplyData() {
        const liveData = JSON.parse(JSON.stringify(mockLiveData)); 
        
        liveData.weather.temp = 24 + Math.random() * 5; 
        liveData.weather.humidity = Math.floor(55 + Math.random() * 20);
        liveData.traffic.congestion = Math.floor(40 + Math.random() * 40); 
        liveData.traffic.avgSpeed = Math.floor(25 + Math.random() * 20); 
        liveData.airQuality.aqi = Math.floor(60 + Math.random() * 60); 
        liveData.airQuality.pm25 = (20 + Math.random() * 30); 

        updateLiveData(liveData);
    }

    // Initial load and setup for refreshing
    fetchAndApplyData();
    setInterval(fetchAndApplyData, 10000); 

    // --- FORM SUBMISSION LOGIC ---
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Stop the form from submitting and reloading the page
            event.preventDefault(); 

            // Use the custom toast notification instead of alert()
            showToast('🎉 Thank you! Your message has been sent successfully.');
            
            // Clear the form fields after submission
            contactForm.reset();
        });
    }

    // --- Other Functionality ---
    
    const hamburger = document.getElementById('hamburger');
    hamburger.addEventListener('click', () => {
        console.log('Hamburger clicked - Mobile menu toggle simulated.');
    });

    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            filterButtons.forEach(btn => btn.classList.remove('filter-active'));
            button.classList.add('filter-active');

            document.querySelectorAll('.news-card').forEach(card => {
                const category = card.dataset.category;
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block'; 
                    card.style.animation = 'fadeIn 0.5s ease-out';
                } else {
                    card.style.display = 'none'; 
                }
            });
        });
    });

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.textContent = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    const statCards = document.querySelectorAll('.stat-number');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.dataset.target);
                animateValue(target, 0, finalValue, 2000);
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    statCards.forEach(card => {
        observer.observe(card);
    });
    
});

// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    if (window.innerWidth < 768) {
        if (navMenu.style.display === 'flex') {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '64px';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'white';
            navMenu.style.padding = '1rem';
            navMenu.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            navMenu.style.zIndex = '999';
        }
    }
});

// Smooth Scrolling for Navigation Links
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('nav-link-active'));
            link.classList.add('nav-link-active');
            
            // Close mobile menu
            if (window.innerWidth < 768) {
                navMenu.style.display = 'none';
            }
        }
    });
});

// Animated Counter for Stats
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Intersection Observer for Stats Animation
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => statsObserver.observe(stat));

// Traffic Points Click Handler
const trafficPoints = document.querySelectorAll('.traffic-point');
trafficPoints.forEach((point) => {
    point.addEventListener('click', function() {
        const status = this.getAttribute('data-status');
        alert(`Traffic Status: ${status}\n\nClick for more details about this area.`);
    });
});

// Incident Markers Click Handler
const incidentMarkers = document.querySelectorAll('.incident-marker');
incidentMarkers.forEach((marker, index) => {
    marker.addEventListener('click', function() {
        const incidents = [
            { type: 'Traffic Accident', severity: 'High', time: '15 minutes ago' },
            { type: 'Road Construction', severity: 'Medium', time: '2 hours ago' }
        ];
        const incident = incidents[index] || incidents[0];
        alert(`⚠️ Incident Alert\n\nType: ${incident.type}\nSeverity: ${incident.severity}\nReported: ${incident.time}`);
    });
});

// Live Data Updates Simulation
function updateLiveData() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    document.getElementById('lastUpdated').textContent = `Last updated: ${timeString}`;
    
    // Update temperature
    const tempElement = document.getElementById('temp');
    const currentTemp = parseFloat(tempElement.textContent);
    const newTemp = (currentTemp + (Math.random() - 0.5) * 0.5).toFixed(1);
    tempElement.textContent = newTemp + '°C';
    
    // Update congestion
    const congestionElement = document.getElementById('congestion');
    const congestionBar = document.getElementById('congestionBar');
    const currentCongestion = parseFloat(congestionElement.textContent);
    const newCongestion = Math.max(20, Math.min(90, currentCongestion + (Math.random() - 0.5) * 10));
    congestionElement.textContent = Math.floor(newCongestion) + '%';
    congestionBar.style.width = newCongestion + '%';
    
    // Update average speed
    const avgSpeedElement = document.getElementById('avgSpeed');
    const avgSpeedDataElement = document.getElementById('avgSpeedData');
    const currentSpeed = parseInt(avgSpeedElement.textContent);
    const newSpeed = Math.max(20, Math.min(60, currentSpeed + Math.floor((Math.random() - 0.5) * 8)));
    avgSpeedElement.textContent = newSpeed;
    avgSpeedDataElement.textContent = newSpeed + ' km/h';
    
    // Update AQI
    const aqiElement = document.getElementById('aqi');
    const currentAqi = parseInt(aqiElement.textContent);
    const newAqi = Math.max(30, Math.min(120, currentAqi + Math.floor((Math.random() - 0.5) * 6)));
    aqiElement.textContent = newAqi + ' 📈';
}

// Update data every 10 seconds
setInterval(updateLiveData, 10000);

// Initialize time on page load
updateLiveData();

// News Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const newsCards = document.querySelectorAll('.news-card');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        const filterValue = this.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('filter-active'));
        this.classList.add('filter-active');
        
        // Filter news cards
        newsCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (filterValue === 'all' || cardCategory === filterValue) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Contact Form Submission Handler
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form container
    const formContainer = document.querySelector('.contact-grid');
    
    // Create thank you message
    const thankYouMessage = document.createElement('div');
    thankYouMessage.style.cssText = `
        background: white;
        padding: 3rem 2rem;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        text-align: center;
        animation: fadeIn 0.5s;
    `;
    
    thankYouMessage.innerHTML = `
        <div style="font-size: 4rem; margin-bottom: 1rem;">✅</div>
        <h2 style="font-size: 2rem; color: #2F80ED; margin-bottom: 1rem;">Thank You!</h2>
        <p style="font-size: 1.125rem; color: #64748b; margin-bottom: 1.5rem;">
            Your message has been received successfully.<br>
            We'll get back to you as soon as possible.
        </p>
        <button id="sendAnotherBtn" style="
            padding: 0.75rem 2rem;
            background: #2F80ED;
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            cursor: pointer;
            transition: background 0.3s;
        ">Send Another Message</button>
    `;
    
    // Replace form with thank you message
    formContainer.innerHTML = '';
    formContainer.appendChild(thankYouMessage);
    
    // Add hover effect to button
    const sendAnotherBtn = document.getElementById('sendAnotherBtn');
    sendAnotherBtn.addEventListener('mouseenter', function() {
        this.style.background = '#1e6fd6';
    });
    sendAnotherBtn.addEventListener('mouseleave', function() {
        this.style.background = '#2F80ED';
    });
    
    // Handle "Send Another Message" button click
    sendAnotherBtn.addEventListener('click', function() {
        // Recreate the form
        formContainer.innerHTML = `
            <form class="contact-form" id="contactForm">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" placeholder="Your Name" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="your email id" required>
                </div>
                <div class="form-group">
                    <label>Message</label>
                    <textarea placeholder="Your message..." required></textarea>
                </div>
                <button type="submit" class="submit-btn">Send Message</button>
            </form>
        `;
        
        // Re-attach the form submit handler to the new form
        const newForm = document.getElementById('contactForm');
        newForm.addEventListener('submit', handleFormSubmit);
    });
}

// Attach initial form submit handler
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', handleFormSubmit);

// Scroll-based Navigation Active State
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('nav-link-active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('nav-link-active');
                }
            });
        }
    });
});

// Add fade-in animation for cards on scroll
const cards = document.querySelectorAll('.data-card, .news-card, .stat-card, .feature-card');
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

cards.forEach(card => cardObserver.observe(card));

// Footer Links Smooth Scroll
const footerLinks = document.querySelectorAll('.footer-link');
footerLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log('Smart City website loaded successfully! 🏙️');