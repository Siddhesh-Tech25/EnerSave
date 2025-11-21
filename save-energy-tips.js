
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Set current year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('open');
            
            if (isOpen) {
                menuIcon.setAttribute('data-lucide', 'x');
            } else {
                menuIcon.setAttribute('data-lucide', 'menu');
            }
            
            if (window.lucide) window.lucide.createIcons();
        });
    }

    /* --- Animation on Scroll --- */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    /* --- Filtering Logic --- */
    const searchInput = document.getElementById('tipSearch');
    const categoryButtons = document.querySelectorAll('.pill');
    const tipCards = document.querySelectorAll('.tip-card');
    let currentCategory = 'all';
    let currentSearch = '';

    // Category Filter
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update Active State
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentCategory = btn.getAttribute('data-category');
            filterTips();
        });
    });

    // Search Filter
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase();
            filterTips();
        });
    }

    function filterTips() {
        tipCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const title = card.querySelector('h3').innerText.toLowerCase();
            const text = card.querySelector('p').innerText.toLowerCase();
            
            const matchesCategory = currentCategory === 'all' || category === currentCategory;
            const matchesSearch = title.includes(currentSearch) || text.includes(currentSearch);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                // Re-trigger fade animation if needed, or just show
                card.classList.add('visible');
            } else {
                card.style.display = 'none';
            }
        });
    }

    /* --- FAQ Accordion --- */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            // Toggle current
            item.classList.toggle('open');
            
            // Optional: Close others
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('open');
                }
            });
        });
    });

    /* --- Savings Calculator Logic --- */
    window.totalSavings = 0;
    window.selectedCount = 0;
    const savingsBar = document.getElementById('savingsBar');
    const totalSavingsDisplay = document.getElementById('totalSavings');
    const itemsCountDisplay = document.getElementById('itemsCount');

    window.togglePlan = function(btn, amount) {
        const isAdded = btn.classList.contains('active');
        
        if (isAdded) {
            // Remove
            btn.classList.remove('active');
            window.totalSavings -= amount;
            window.selectedCount--;
        } else {
            // Add
            btn.classList.add('active');
            window.totalSavings += amount;
            window.selectedCount++;
        }

        // Update Display
        totalSavingsDisplay.innerText = '$' + window.totalSavings;
        itemsCountDisplay.innerText = window.selectedCount + (window.selectedCount === 1 ? ' item selected' : ' items selected');

        // Show/Hide Bar
        if (window.selectedCount > 0) {
            savingsBar.classList.add('visible');
        } else {
            savingsBar.classList.remove('visible');
        }
    };
});
