// app.js
class PopupManager {
    constructor() {
        this.desktop = document.getElementById('video-container') || document.getElementById('desktop');
        this.windowCount = 0; // Total windows created so far
        this.activeWindows = 0; // Currently visible windows
        this.highestZ = 100;
        
        this.config = {
            maxWindows: 26, // STRICT LIMIT
            imageFolder: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '8.jpg', '9.jpg', '10.jpg'],
            firstImage: 'ESIMENE.jpg',
            bgImage: 'ESSA LEHT.jpg',
            initialDelay: 3000 
        };

        this.preloadImages();

        if (this.desktop) {
            setTimeout(() => {
                this.createWindow();
            }, this.config.initialDelay);
        }
    }

    preloadImages() {
        const allImages = [this.config.bgImage, this.config.firstImage, ...this.config.imageFolder];
        allImages.forEach(src => {
            const img = new Image();
            img.src = `images/${src}`;
        });
        console.log("Preloading started. Limit set to 26 popups.");
    }

    createWindow() {
        // Global check: stop if we have reached the 26-popup limit
        if (this.windowCount >= this.config.maxWindows) {
            console.log("Max popup limit (26) reached.");
            return;
        }

        this.windowCount++;
        this.highestZ++;

        const win = document.createElement('div');
        win.className = 'popup-window';
        win.style.zIndex = this.highestZ;

        // Randomized positioning
        const posX = Math.random() * (window.innerWidth - 500);
        const posY = Math.random() * (window.innerHeight - 400);
        win.style.left = Math.max(0, posX) + "px";
        win.style.top = Math.max(0, posY) + "px";

        // Logic: First window gets ESIMENE.jpg, others get 1-10.jpg
        let currentImg = (this.windowCount === 1) 
            ? this.config.firstImage 
            : this.config.imageFolder[Math.floor(Math.random() * this.config.imageFolder.length)];

        win.innerHTML = `
            <div class="title-bar">
                <span class="title-text">Warning!</span>
                <div class="controls">
                    <button class="min-btn">_</button>
                    <button class="close-btn">X</button>
                </div>
            </div>
            <div class="content-area">
                <img src="images/${currentImg}" alt="Popup Content">
            </div>
        `;

        win.addEventListener('mousedown', () => {
            this.highestZ++;
            win.style.zIndex = this.highestZ;
        });

        const closeBtn = win.querySelector('.close-btn');
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            win.remove();
            
            // On close, try to spawn 2 new windows, but respect the 26 limit
            this.createWindow(); 
            this.createWindow(); 
        });

        this.desktop.appendChild(win);
    }
}

new PopupManager();