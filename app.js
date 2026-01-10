// app.js
class PopupManager {
    constructor() {
        this.desktop = document.getElementById('video-container') || document.getElementById('desktop');
        this.windowCount = 0;
        this.highestZ = 100;
        this.config = {
            maxWindows: 26, 
            // Updated to 1-10 as per your folder description
            imageFolder: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '8.jpg', '9.jpg', '10.jpg'],
            firstImage: 'ESIMENE.jpg',
            initialDelay: 3000 
        };

        if (this.desktop) {
            setTimeout(() => {
                this.createWindow();
            }, this.config.initialDelay);
        } else {
            console.error("Could not find a container div!");
        }
    }

    createWindow() {
        if (this.config.maxWindows !== null && this.windowCount >= this.config.maxWindows) {
            return;
        }

        this.windowCount++;
        this.highestZ++;

        const win = document.createElement('div');
        win.className = 'popup-window';
        win.style.zIndex = this.highestZ;

        const posX = Math.random() * (window.innerWidth - 500);
        const posY = Math.random() * (window.innerHeight - 400);
        win.style.left = Math.max(0, posX) + "px";
        win.style.top = Math.max(0, posY) + "px";

        // LOGIC: Use ESIMENE.png only for the first window, otherwise pick random 1-10
        let currentImg;
        if (this.windowCount === 1) {
            currentImg = this.config.firstImage;
        } else {
            currentImg = this.config.imageFolder[Math.floor(Math.random() * this.config.imageFolder.length)];
        }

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
            // Spawns two more windows when one is closed
            this.createWindow(); 
            this.createWindow(); 
        });

        this.desktop.appendChild(win);
    }
}

new PopupManager();