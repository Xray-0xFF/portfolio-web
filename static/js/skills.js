const skillsData = [
            { icon: '<i class="fa-solid fa-chart-line" style="color: #74C0FC;"></i>', title: 'Data Science', desc: 'Currently learning data science fundamentals and building small practical projects.' },
            { icon: '<i class="fa-solid fa-code" style="color: #74C0FC;"></i>', title: 'Web Development', desc: 'Building modern responsive interfaces and exploring full-stack technologies.' },
            { icon: '<i class="fa-solid fa-shield-halved" style="color: #74C0FC;"></i>', title: 'Cybersecurity', desc: 'Studying network security and ethical hacking to protect digital assets.' },
            { icon: '<i class="fa-solid fa-microchip" style="color: #74C0FC;"></i>', title: 'System Arch', desc: 'Analyzing low-level systems and compiler design for optimized performance.' },
            { icon: '<i class="fa-solid fa-database" style="color: #74C0FC;"></i>', title: 'Databases', desc: 'Managing and optimizing relational and non-relational data structures.' }
        ];

        let currentIndex = 0;
        const pWrapper = document.getElementById('pagination');

        // Create Indicators
        skillsData.forEach((_, i) => {
            const ind = document.createElement('div');
            ind.className = `p-indicator ${i === currentIndex ? 'p-active' : ''}`;
            ind.onclick = () => userJump(i);
            pWrapper.appendChild(ind);
        });

        function updateSlider(n) {
            currentIndex = n;
            const indicators = document.querySelectorAll('.p-indicator');
            
            // Update Content
            document.getElementById('skillIcon').innerHTML = skillsData[currentIndex].icon;
            document.getElementById('skillTitle').innerText = skillsData[currentIndex].title;
            document.getElementById('skillDesc').innerText = skillsData[currentIndex].desc;
            
            // Update Active Class
            indicators.forEach(ind => ind.classList.remove('p-active'));
            indicators[currentIndex].classList.add('p-active');
        }

        // Auto Pagination Logic
        let timer = setInterval(() => {
            updateSlider((currentIndex + 1) % skillsData.length);
        }, 4000);

        // Manual Click Logic
        function userJump(n) {
            clearInterval(timer);
            updateSlider(n);
            timer = setInterval(() => {
                updateSlider((currentIndex + 1) % skillsData.length);
            }, 4000);
        }