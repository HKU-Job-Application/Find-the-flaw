// nav.js – adds a fixed navigation bar at the bottom of every level page
(function() {
    // ---- List of levels in order (must match the order in welcome.html) ----
    const levelList = [
        "Calculus_1.html",
        "Complex_1.html",
        "Group_1.html",
        "Induction_1.html",
        "Linear_1.html",
        "Linear_2.html",
    "Linear_3.html",      // ← new level
        "Real_1.html"
    ];

    // Get current filename
    const currentFile = window.location.pathname.split('/').pop();
    const currentIndex = levelList.indexOf(currentFile);

    // Function to create the fixed bottom bar
    function addBottomNavBar() {
        // Avoid duplicate bar
        if (document.getElementById('globalNavBar')) return;

        // Create the bar container
        const bar = document.createElement('div');
        bar.id = 'globalNavBar';
        bar.style.position = 'fixed';
        bar.style.bottom = '0';
        bar.style.left = '0';
        bar.style.width = '100%';
        bar.style.backgroundColor = '#f0f2f5';
        bar.style.padding = '12px 20px';
        bar.style.boxShadow = '0 -2px 8px rgba(0,0,0,0.1)';
        bar.style.display = 'flex';
        bar.style.justifyContent = 'center';
        bar.style.gap = '20px';
        bar.style.zIndex = '1000';
        bar.style.fontFamily = 'Segoe UI, system-ui, sans-serif';

        // Helper to create a button
        function createButton(text, id, disabled) {
            const btn = document.createElement('button');
            btn.id = id;
            btn.textContent = text;
            btn.style.background = '#3b82f6';
            btn.style.border = 'none';
            btn.style.color = 'white';
            btn.style.padding = '10px 24px';
            btn.style.borderRadius = '40px';
            btn.style.fontWeight = 'bold';
            btn.style.fontSize = '0.9rem';
            btn.style.cursor = 'pointer';
            btn.style.transition = '0.1s';
            if (disabled) {
                btn.disabled = true;
                btn.style.opacity = '0.5';
                btn.style.cursor = 'not-allowed';
            } else {
                btn.addEventListener('mouseenter', () => btn.style.background = '#2563eb');
                btn.addEventListener('mouseleave', () => btn.style.background = '#3b82f6');
            }
            return btn;
        }

        const prevBtn = createButton('← Previous Level', 'prevLevelBtn', currentIndex <= 0);
        const welcomeBtn = createButton('🏠 Back to Welcome', 'welcomeBtn', false);
        const nextBtn = createButton('Next Level →', 'nextLevelBtn', currentIndex >= levelList.length - 1);

        bar.appendChild(prevBtn);
        bar.appendChild(welcomeBtn);
        bar.appendChild(nextBtn);

        // Attach click handlers
        if (!prevBtn.disabled) {
            prevBtn.addEventListener('click', () => window.location.href = levelList[currentIndex - 1]);
        }
        welcomeBtn.addEventListener('click', () => window.location.href = 'welcome.html');
        if (!nextBtn.disabled) {
            nextBtn.addEventListener('click', () => window.location.href = levelList[currentIndex + 1]);
        }

        // Add the bar to the page
        document.body.appendChild(bar);

        // Add extra padding to the bottom of the game container so content isn't hidden behind the fixed bar
        const gameContainer = document.querySelector('.game-container');
        if (gameContainer) {
            gameContainer.style.marginBottom = '70px';
        } else {
            // Fallback: add padding to body
            document.body.style.paddingBottom = '70px';
        }
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addBottomNavBar);
    } else {
        addBottomNavBar();
    }
})();