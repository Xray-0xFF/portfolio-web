document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.sk-tab');
    const cards = document.querySelectorAll('.sk-proj-card');
    const sliderImg = document.getElementById('main-project-img');

    // 1. Photo Slider Logic
    const projectImages = [
        "../../static/images/blue_kali_dragon-wallpaper-3554x1999.jpg",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
        "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800"
    ];

    let currentImgIndex = 0;

    window.changeSlide = function(direction) {
        if (!sliderImg) return;
        currentImgIndex = (currentImgIndex + direction + projectImages.length) % projectImages.length;
        sliderImg.src = projectImages[currentImgIndex];
    };

    // 2. Filter Logic
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // UI Toggle
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');

            cards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = "block"; // Shows the card
                } else {
                    card.style.display = "none";  // Hides the card
                }
            });
        });
    });

    // 3. Dynamic Counter Logic
    function updateCounts() {
        tabs.forEach(tab => {
            const filter = tab.getAttribute('data-filter');
            let count = 0;

            if (filter === 'all') {
                count = cards.length;
            } else {
                count = document.querySelectorAll(`.sk-proj-card[data-category="${filter}"]`).length;
            }

            // This replaces the number inside the parentheses ( )
            tab.innerText = tab.innerText.replace(/\(\d+\)/, `(${count})`);
        });
    }

    updateCounts();
});