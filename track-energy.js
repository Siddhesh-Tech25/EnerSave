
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

    /* --- Live Gauge Simulation --- */
    const gaugeFill = document.getElementById('gaugeFill');
    const usageValue = document.getElementById('usageValue');
    let currentKw = 2.4;

    function updateGauge() {
        // Simulate random fluctuation
        const change = (Math.random() - 0.5) * 0.4; // +/- 0.2
        currentKw = Math.max(0.5, Math.min(5.0, currentKw + change));
        
        // Update text
        usageValue.innerText = currentKw.toFixed(1);

        // Update Gauge Rotate (0 to 180 degrees maps to 0 to 5kW)
        // 5kW = 180deg
        const percentage = (currentKw / 5) * 100;
        const degrees = (currentKw / 5) * 180;
        
    
        const deg = Math.round(degrees);
        gaugeFill.style.background = `conic-gradient(from 270deg, var(--primary) 0deg, var(--primary) ${deg}deg, transparent ${deg}deg)`;
    }

    setInterval(updateGauge, 2000); // Update every 2 seconds
    updateGauge(); // Initial call


    /* --- Bill Calculator Logic --- */
    const currentReadingInput = document.getElementById('currentReading');
    const rateInput = document.getElementById('rate');
    const totalCostDisplay = document.getElementById('totalCost');

    function calculateBill() {
        const reading = parseFloat(currentReadingInput.value) || 0;
        const rate = parseFloat(rateInput.value) || 0;
        const total = reading * rate;
        
        totalCostDisplay.innerText = '$' + total.toFixed(2);
    }

    if (currentReadingInput && rateInput) {
        currentReadingInput.addEventListener('input', calculateBill);
        rateInput.addEventListener('input', calculateBill);
    }
    
    // Add interaction to Switch Toggles
    const switches = document.querySelectorAll('.switch input');
    switches.forEach(sw => {
        sw.addEventListener('change', function() {
            const card = this.closest('.device-item');
            const infoP = card.querySelector('.device-info p');
            
            if (this.checked) {
                card.classList.add('active');
                if(infoP.innerText.includes('OFF')) {
                    infoP.innerText = "0.5 kWh • ON"; // Mock value
                }
            } else {
                card.classList.remove('active');
                infoP.innerText = "Standby • OFF";
            }
        });
    });

});
