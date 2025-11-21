document.addEventListener('DOMContentLoaded', () => {
    // Initialize Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Password Toggle Logic
    const toggleBtns = document.querySelectorAll('.toggle-password');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            const icon = btn.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.setAttribute('data-lucide', 'eye-off');
            } else {
                input.type = 'password';
                icon.setAttribute('data-lucide', 'eye');
            }
            
            if (window.lucide) window.lucide.createIcons();
        });
    });

    // Form Submission Simulation
    const forms = document.querySelectorAll('.auth-form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = form.querySelector('button[type="submit"]');
            const originalContent = btn.innerHTML;
            
            // Loading State
            btn.innerHTML = `<div class="spinner"></div> Processing...`;
            btn.style.opacity = '0.8';
            btn.disabled = true;

            // Simulate API Call
            setTimeout(() => {
                btn.innerHTML = `<i data-lucide="check"></i> Success!`;
                btn.style.backgroundColor = '#22C55E';
                
                if (window.lucide) window.lucide.createIcons();

                setTimeout(() => {
                    // Redirect to dashboard/home
                    window.location.href = 'index.html';
                }, 1000);
            }, 1500);
        });
    });
});

// Add simple spinner styles dynamically
const style = document.createElement('style');
style.innerHTML = `
    .spinner {
        width: 1.25rem; height: 1.25rem;
        border: 2px solid #fff;
        border-top-color: transparent;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
        display: inline-block;
        margin-right: 0.5rem;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
`;
document.head.appendChild(style);