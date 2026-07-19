// ========== MENU TOGGLE (DESKTOP ONLY) ==========
document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.getElementById('menu-button');
    const sidebar = document.querySelector('.left-things-bar');
    
    // Only enable on desktop (≥1024px)
    function isDesktop() {
        return window.innerWidth >= 1024;
    }

    // Create overlay if not exists
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);
    }

    function toggleSidebar(e) {
        if (!isDesktop() && false ) return;
        e.stopPropagation();
        sidebar.classList.toggle('show');
        overlay.classList.toggle('show');
    }

    function closeSidebar() {
        sidebar.classList.remove('show');
        overlay.classList.remove('show');
    }

    if (menuBtn) {
        // Remove any existing listener to avoid duplication
        const newBtn = menuBtn.cloneNode(true);
        menuBtn.parentNode.replaceChild(newBtn, menuBtn);
        newBtn.addEventListener('click', toggleSidebar);
    }

    overlay.addEventListener('click', closeSidebar);

    // Close sidebar on resize if switching to non-desktop
    window.addEventListener('resize', function() {
        if (!isDesktop() && sidebar.classList.contains('show')) {
            closeSidebar();
        }
    });
});

// ========== DROPDOWN MENU (unchanged) ==========
const toggle = document.querySelector('.dropdown-toggle');
const dropdown = document.querySelector('.dropdown-menu');

if (toggle && dropdown) {
    toggle.addEventListener('click', (input) => {
        input.stopPropagation();
        dropdown.classList.toggle('active');
    });
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        dropdown.classList.remove('active');
    });
}

// ========== FREELANCE BADGE (unchanged) ==========
const isAvailableForFreelance = true;
const badge = document.getElementById("freelanceStatus");
if (badge && !isAvailableForFreelance) {
    badge.style.display = "none";
}

// ========== IMAGE SLIDER / PAGINATION (unchanged) ==========
document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("slider");
    const slides = document.querySelectorAll(".slide");
    const prev = document.getElementById("prev");
    const next = document.getElementById("next");

    if (slider && slides.length && prev && next) {
        let index = 0;
        function updateSlider() {
            slider.style.transform = `translateX(-${index * 100}%)`;
        }
        next.addEventListener("click", () => {
            index = (index + 1) % slides.length;
            updateSlider();
        });
        prev.addEventListener("click", () => {
            index = (index - 1 + slides.length) % slides.length;
            updateSlider();
        });
    }
});



























