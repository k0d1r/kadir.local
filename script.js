// Interactive JavaScript for kadir.cloud under construction page

document.addEventListener('DOMContentLoaded', function() {
    // Animate progress bar on page load
    animateProgressBar();
    
    // Add floating animation to features
    addFloatingAnimation();
    
    // Add click effects to social links
    addSocialLinkEffects();
    
    // Add parallax effect to clouds
    addParallaxEffect();
    
    // Add typing effect to main heading
    addTypingEffect();
    
    // Add random cloud generation
    generateRandomClouds();
});

// Animate progress bar
function animateProgressBar() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        setTimeout(() => {
            progressFill.style.width = '75%';
        }, 1000);
    }
}

// Add floating animation to features
function addFloatingAnimation() {
    const features = document.querySelectorAll('.feature');
    
    features.forEach((feature, index) => {
        feature.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.transition = 'all 0.3s ease';
        });
        
        feature.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add staggered animation on load
        setTimeout(() => {
            feature.style.opacity = '0';
            feature.style.transform = 'translateY(30px)';
            feature.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                feature.style.opacity = '1';
                feature.style.transform = 'translateY(0)';
            }, index * 200);
        }, 1000);
    });
}

// Add click effects to social links
function addSocialLinkEffects() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add parallax effect to clouds
function addParallaxEffect() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const clouds = document.querySelectorAll('.cloud');
        
        clouds.forEach((cloud, index) => {
            const speed = 0.5 + (index * 0.1);
            cloud.style.transform = `translateX(${scrolled * speed}px)`;
        });
    });
}

// Add typing effect to main heading
function addTypingEffect() {
    const heading = document.querySelector('.logo h1');
    if (!heading) return;
    
    const text = heading.textContent;
    heading.textContent = '';
    heading.style.borderRight = '2px solid #fff';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heading.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 150);
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                heading.style.borderRight = 'none';
            }, 1000);
        }
    };
    
    setTimeout(typeWriter, 2000);
}

// Generate random clouds
function generateRandomClouds() {
    const cloudsContainer = document.querySelector('.clouds');
    
    for (let i = 0; i < 3; i++) {
        const cloud = document.createElement('div');
        cloud.className = 'cloud';
        cloud.style.width = Math.random() * 60 + 40 + 'px';
        cloud.style.height = Math.random() * 20 + 20 + 'px';
        cloud.style.top = Math.random() * 80 + 10 + '%';
        cloud.style.left = '-100px';
        cloud.style.animationDelay = Math.random() * 20 + 's';
        cloud.style.animationDuration = (Math.random() * 10 + 15) + 's';
        
        // Add pseudo-elements for cloud shape
        const before = document.createElement('div');
        before.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.8);
            border-radius: 50px;
            width: ${parseInt(cloud.style.width) * 0.6}px;
            height: ${parseInt(cloud.style.width) * 0.6}px;
            top: -${parseInt(cloud.style.width) * 0.3}px;
            left: 10px;
        `;
        
        const after = document.createElement('div');
        after.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.8);
            border-radius: 50px;
            width: ${parseInt(cloud.style.width) * 0.7}px;
            height: ${parseInt(cloud.style.width) * 0.5}px;
            top: -${parseInt(cloud.style.width) * 0.2}px;
            right: 10px;
        `;
        
        cloud.appendChild(before);
        cloud.appendChild(after);
        cloudsContainer.appendChild(cloud);
    }
}

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add smooth scrolling for any anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add mouse movement parallax effect
document.addEventListener('mousemove', function(e) {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    const floatingElements = document.querySelectorAll('.floating-icon');
    floatingElements.forEach((element, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed * 20;
        const y = (mouseY - 0.5) * speed * 20;
        
        element.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.feature, .status-card, .contact-info, .social-links').forEach(el => {
    observer.observe(el);
});
