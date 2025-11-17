document.addEventListener('DOMContentLoaded', function() {
            
    const pages = document.querySelectorAll('.page-content');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.nav-link-mobile');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    // --- Mobile Menu Toggle ---
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    // --- Page Navigation ---
    function showPage(pageId) {
        // Hide all pages
        pages.forEach(page => {
            page.style.display = 'none';
        });
        
        // Show the target page
        const targetPage = document.getElementById(`page-${pageId}`);
        if (targetPage) {
            targetPage.style.display = 'block';
        }
        
        // Update active nav link (desktop)
        // We select all nav-links, including the logo, for this
        const allNavLinks = document.querySelectorAll('.nav-link');
        allNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            }
        });
        
        // Also update mobile nav link active state
        mobileNavLinks.forEach(link => {
            link.classList.remove('active'); // You might need a mobile-active style
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            }
        });

        // Close mobile menu
        mobileMenu.classList.add('hidden');
        
        // Scroll to top
        window.scrollTo(0, 0);
    }

    // Add click listeners to desktop nav links (and logo)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.dataset.page;
            // Only navigate if a pageId is set
            if (pageId) {
                showPage(pageId);
            }
        });
    });

    // Add click listeners to mobile nav links
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.dataset.page;
            if (pageId) {
                showPage(pageId);
            }
        });
    });

    // --- Gallery Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- Sliders (Hero & Testimonial) ---
    function initSlider(sliderId, trackId, dotsId, autoPlay = true) {
        const track = document.getElementById(trackId);
        const dotsContainer = document.getElementById(dotsId);
        if (!track) return;
        
        const slides = Array.from(track.children);
        if (slides.length === 0) return; // No slides, do nothing
        
        let currentIndex = 0;

        // Create dots
        if (dotsContainer) {
            // Clear existing dots before adding new ones
            dotsContainer.innerHTML = '';
            slides.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.classList.add('slider-dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    goToSlide(index);
                });
                dotsContainer.appendChild(dot);
            });
        }
        const dots = dotsContainer ? Array.from(dotsContainer.children) : [];

        function goToSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            
            track.style.transform = `translateX(-${index * 100}%)`;
            currentIndex = index;
            
            if (dots.length > 0) {
                dots.forEach(dot => dot.classList.remove('active'));
                dots[currentIndex].classList.add('active');
            }
        }

        if (autoPlay) {
            setInterval(() => {
                goToSlide(currentIndex + 1);
            }, 5000); // Auto-scroll every 5 seconds
        }
    }

    initSlider('hero-slider', 'hero-slider-track', 'hero-slider-dots', true);
    initSlider('testimonial-slider', 'testimonial-slider-track', null, true);
    
    // --- Contact Form ---
    const contactForm = document.getElementById('contact-form');
    const formSuccessMessage = document.getElementById('form-success-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // In a real app, you'd send this data to a server.
            // For this demo, we'll just show a success message.
            contactForm.style.display = 'none';
            if (formSuccessMessage) {
                formSuccessMessage.style.display = 'block';
            }
        });
    }

});