/**
 * ========================================================================
 *   EDUBRIDGE - MODERN EDUCATIONAL RESOURCE PORTAL JAVASCRIPT
 *   Description: Fully responsive client-side logic for search, filters,
 *                favorites system, dark mode, animations, and counters.
 * ========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- DOM Elements ---
    const loadingOverlay = document.getElementById('loading-overlay');
    const header = document.getElementById('header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const themeToggleBtn = document.getElementById('theme-toggle');
    const backToTopBtn = document.getElementById('back-to-top');
    
    // Search & Filters
    const searchInput = document.getElementById('live-search');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const categoryCards = document.querySelectorAll('.category-card');
    const searchCards = document.querySelectorAll('.search-card');
    const booksGrid = document.getElementById('books-grid');
    
    // Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Contact Form
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    // --- State Variables ---
    let activeSubjectFilter = 'all';
    let isFavoriteOnlyFilter = false;
    let searchQuery = '';
    let favoritedIds = JSON.parse(localStorage.getItem('edubridge_favorites')) || [];

    // ================= 1. Loading Overlay =================
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingOverlay.classList.add('fade-out');
        }, 500); // Small delay for visual fluidness
    });

    // Fallback if load event doesn't fire fast
    setTimeout(() => {
        if (!loadingOverlay.classList.contains('fade-out')) {
            loadingOverlay.classList.add('fade-out');
        }
    }, 2000);

    // ================= 2. Dark Mode Manager =================
    const initializeTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    themeToggleBtn.addEventListener('click', () => {
        const isDarkNow = document.documentElement.classList.contains('dark');
        if (isDarkNow) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    initializeTheme();

    // ================= 3. Header Scroll & Mobile Menu =================
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top visibility
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Back to top scroll handler
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ================= 4. Active Nav Highlighting (Scroll Spy) =================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 100; // Offset for header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);

    // ================= 5. Favorite System =================
    const updateFavoriteUI = () => {
        searchCards.forEach(card => {
            const cardId = card.getAttribute('data-id');
            const favBtn = card.querySelector('.fav-btn');
            
            if (favBtn) {
                if (favoritedIds.includes(cardId)) {
                    favBtn.classList.add('active');
                    favBtn.querySelector('svg').setAttribute('fill', 'currentColor');
                } else {
                    favBtn.classList.remove('active');
                    favBtn.querySelector('svg').setAttribute('fill', 'none');
                }
            }
        });
    };

    // Attach click events to heart buttons
    searchCards.forEach(card => {
        const favBtn = card.querySelector('.fav-btn');
        if (favBtn) {
            favBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const cardId = card.getAttribute('data-id');
                const index = favoritedIds.indexOf(cardId);
                
                if (index === -1) {
                    favoritedIds.push(cardId);
                } else {
                    favoritedIds.splice(index, 1);
                }
                
                localStorage.setItem('edubridge_favorites', JSON.stringify(favoritedIds));
                updateFavoriteUI();

                // If currently filtering favorites, re-trigger search to update layout
                if (isFavoriteOnlyFilter) {
                    filterResources();
                }
            });
        }
    });

    updateFavoriteUI();

    // ================= 6. Live Search & Category Filtering =================
    
    // Core filter mechanism
    const filterResources = () => {
        let visibleCount = 0;
        let booksVisible = 0;

        searchCards.forEach(card => {
            const cardTitle = card.getAttribute('data-title').toLowerCase();
            const cardSubject = card.getAttribute('data-subject');
            const cardAuthor = card.getAttribute('data-author').toLowerCase();
            const cardId = card.getAttribute('data-id');

            // 1. Search Query Match
            const matchesSearch = cardTitle.includes(searchQuery) || 
                                  cardSubject.toLowerCase().includes(searchQuery) || 
                                  cardAuthor.includes(searchQuery);

            // 2. Category Match
            const matchesSubject = activeSubjectFilter === 'all' || cardSubject === activeSubjectFilter;

            // 3. Favorites Match
            const matchesFavorite = !isFavoriteOnlyFilter || favoritedIds.includes(cardId);

            // Combine all constraints
            if (matchesSearch && matchesSubject && matchesFavorite) {
                card.style.display = 'flex';
                visibleCount++;
                if (card.parentElement.id === 'books-grid') {
                    booksVisible++;
                }
            } else {
                card.style.display = 'none';
            }
        });

        // Handle "No books found" within the main Library grid
        let noBooksMsg = document.getElementById('no-books-results');
        if (booksVisible === 0) {
            if (!noBooksMsg) {
                noBooksMsg = document.createElement('div');
                noBooksMsg.id = 'no-books-results';
                noBooksMsg.className = 'no-results glass-card';
                noBooksMsg.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom:1rem; color:var(--text-muted);"><circle cx="12" cy="12" r="10"/><path d="m21 21-4.3-4.3"/><path d="M8 12h8"/></svg>
                    <h3>No matching textbooks found</h3>
                    <p>Try refining your search terms or choosing a different subject filter.</p>
                `;
                booksGrid.appendChild(noBooksMsg);
            }
            noBooksMsg.style.display = 'block';
        } else if (noBooksMsg) {
            noBooksMsg.style.display = 'none';
        }
    };

    // Filter Buttons Click (Books Library)
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active classes
            filterButtons.forEach(b => b.classList.remove('active'));
            
            // Set current state
            const target = btn.getAttribute('data-filter');
            
            if (btn.id === 'filter-fav-btn') {
                isFavoriteOnlyFilter = true;
                activeSubjectFilter = 'all';
                btn.classList.add('active');
            } else {
                isFavoriteOnlyFilter = false;
                activeSubjectFilter = target;
                btn.classList.add('active');
            }
            
            filterResources();
        });
    });

    // Live Search Input Listener
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        filterResources();
    });

    // Category Cards click handlers (scroll down and filter)
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const subject = card.getAttribute('data-category');
            
            // Clear search query value and state
            searchInput.value = '';
            searchQuery = '';

            // Handle favorites shortcut
            if (card.id === 'fav-shortcut-card') {
                isFavoriteOnlyFilter = true;
                activeSubjectFilter = 'all';
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.id === 'filter-fav-btn') btn.classList.add('active');
                });
            } else {
                isFavoriteOnlyFilter = false;
                activeSubjectFilter = subject;
                // Highlight correct button
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.getAttribute('data-filter') === subject) {
                        btn.classList.add('active');
                    }
                });
            }

            filterResources();

            // Smooth scroll to books library
            document.getElementById('books').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // ================= 7. Animated Counters (Stats Section) =================
    const statsSection = document.getElementById('stats');
    const counters = document.querySelectorAll('.stat-num');
    let countersAnimated = false;

    const runCounterAnimation = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 1500; // 1.5 seconds
            const startTime = performance.now();

            const updateCount = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // EaseOutQuad formula for smoother ending
                const easeProgress = progress * (2 - progress);
                
                const currentValue = Math.floor(easeProgress * target);
                
                if (target === 500) {
                    counter.innerText = currentValue + "+";
                } else if (target === 100) {
                    counter.innerText = currentValue + "+";
                } else if (target === 50) {
                    counter.innerText = currentValue + "+";
                } else if (target === 1000) {
                    counter.innerText = currentValue + "+";
                } else {
                    counter.innerText = currentValue;
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target + (target !== 10000 ? "+" : "");
                }
            };

            requestAnimationFrame(updateCount);
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                runCounterAnimation();
                countersAnimated = true;
                statsObserver.unobserve(statsSection);
            }
        });
    }, { threshold: 0.3 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ================= 8. FAQ Accordion =================
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const body = item.querySelector('.faq-body');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all active items
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-body').style.maxHeight = null;
            });

            // Toggle selected item
            if (!isActive) {
                item.classList.add('active');
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });

    // ================= 9. Scroll Reveal Animations =================
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve since we want them to stay revealed
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // ================= 10. Contact Form Validation & Submission =================
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            // Simple validation check
            if (!name || !email || !subject || !message) {
                showFormStatus('Please fill in all the required fields.', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showFormStatus('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate form submission process
            showFormStatus('Sending message...', 'info');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;

            setTimeout(() => {
                showFormStatus('Thank you! Your message has been sent successfully. We will get back to you shortly.', 'success');
                contactForm.reset();
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    const validateEmail = (email) => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    const showFormStatus = (message, type) => {
        formStatus.textContent = message;
        formStatus.className = 'form-status'; // Reset classes
        
        if (type === 'success') {
            formStatus.classList.add('success');
        } else if (type === 'error') {
            formStatus.classList.add('error');
        } else {
            formStatus.style.display = 'block';
            formStatus.style.color = 'var(--text-muted)';
        }
    };
});
