// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Professional placeholder project data
const projects = [
    {
        title: "Expense Tracker Dashboard",
        description: "A comprehensive personal finance application to track daily expenses and income. Features interactive charts, budget goals, and categorizations to help users manage their money effectively.",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop",
        tags: ["JavaScript", "HTML", "CSS", "Chart.js"]
    },
    {
        title: "E-Commerce Platform Redesign",
        description: "A full-stack e-commerce solution with dynamic product routing, cart management, and seamless payments. Designed with a user-centric approach resulting in a 40% increase in conversions.",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
        tags: ["React", "Node.js", "Stripe"]
    }
];

// Inject projects into the DOM dynamically
const grid = document.getElementById('projectGrid');

projects.forEach((project, index) => {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    // Add staggered animation delay
    card.style.animation = `fadeInUp 0.8s ease-out forwards ${0.2 * index}s`;
    card.style.opacity = '0'; // Starting state for animation
    
    card.innerHTML = `
        <div class="project-img">
            <img src="${project.image}" alt="${project.title}" loading="lazy">
        </div>
        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            <div class="tech-stack">
                ${project.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('')}
            </div>
        </div>
    `;
    grid.appendChild(card);
});

// Implementation of Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select elements that need scroll animation
document.querySelectorAll('.project-card, .about-section, .skills-container, .section-header').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    observer.observe(el);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Adjust for navbar height
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});
