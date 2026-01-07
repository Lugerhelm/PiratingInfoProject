// app.js
class PopupManager {
    constructor() {
        // Updated to search for either #video-container or #desktop
        this.desktop = document.getElementById('video-container') || document.getElementById('desktop');
        this.windowCount = 0;
        this.highestZ = 100;
        this.config = {
            maxWindows: 20, 
            imageFolder: ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png', '7.png'],
            initialDelay: 3000 // 3 seconds in milliseconds
        };

        console.log("PopupManager Initialized. Waiting 3 seconds...");

        if (this.desktop) {
            // WAIT 3 SECONDS BEFORE OPENING THE FIRST WINDOW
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

        // Positioning logic
        const posX = Math.random() * (window.innerWidth - 500);
        const posY = Math.random() * (window.innerHeight - 400);
        win.style.left = Math.max(0, posX) + "px";
        win.style.top = Math.max(0, posY) + "px";

        const randomImg = this.config.imageFolder[Math.floor(Math.random() * this.config.imageFolder.length)];

        win.innerHTML = `
            <div class="title-bar">
                <span class="title-text">Warning!</span>
                <div class="controls">
                    <button class="min-btn">_</button>
                    <button class="close-btn">X</button>
                </div>
            </div>
            <div class="content-area">
                <img src="images/${randomImg}" alt="Popup Content">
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
            // Optional: You can add a small delay here too if you want them to chain
            this.createWindow(); 
            this.createWindow(); 
        });

        this.desktop.appendChild(win);
    }
}

// Start the script
new PopupManager();