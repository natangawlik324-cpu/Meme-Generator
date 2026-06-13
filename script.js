class MemeGenerator {
    constructor() {
        this.canvas = document.getElementById('memeCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.image = null;
        this.topText = '';
        this.bottomText = '';
        this.fontSize = 50;
        this.fontColor = '#ffffff';
        this.fontFamily = 'Impact';
        this.strokeWidth = 3;
        this.boldText = false;

        this.initEventListeners();
        this.loadPresetImage('https://via.placeholder.com/800x600/4a90e2/ffffff?text=Your+Meme+Here');
    }

    initEventListeners() {
        // Image upload
        document.getElementById('imageUpload').addEventListener('change', (e) => this.handleImageUpload(e));

        // Preset images
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.loadPresetImage(e.target.dataset.url);
            });
        });

        // Text inputs
        document.getElementById('topText').addEventListener('input', (e) => {
            this.topText = e.target.value.toUpperCase();
            this.redraw();
        });

        document.getElementById('bottomText').addEventListener('input', (e) => {
            this.bottomText = e.target.value.toUpperCase();
            this.redraw();
        });

        // Font size
        document.getElementById('fontSize').addEventListener('input', (e) => {
            this.fontSize = parseInt(e.target.value);
            document.getElementById('fontSizeValue').textContent = `${this.fontSize}px`;
            this.redraw();
        });

        // Font color
        document.getElementById('fontColor').addEventListener('input', (e) => {
            this.fontColor = e.target.value;
            this.redraw();
        });

        // Font family
        document.getElementById('fontFamily').addEventListener('change', (e) => {
            this.fontFamily = e.target.value;
            this.redraw();
        });

        // Stroke width
        document.getElementById('strokeWidth').addEventListener('input', (e) => {
            this.strokeWidth = parseInt(e.target.value);
            document.getElementById('strokeWidthValue').textContent = `${this.strokeWidth}px`;
            this.redraw();
        });

        // Bold text
        document.getElementById('boldText').addEventListener('change', (e) => {
            this.boldText = e.target.checked;
            this.redraw();
        });

        // Download button
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadMeme());

        // Reset button
        document.getElementById('resetBtn').addEventListener('click', () => this.reset());
    }

    handleImageUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            this.loadImageFromUrl(e.target.result);
        };
        reader.readAsDataURL(file);
    }

    loadPresetImage(url) {
        this.loadImageFromUrl(url);
    }

    loadImageFromUrl(url) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            this.image = img;
            this.redraw();
        };
        img.onerror = () => {
            console.error('Failed to load image');
            this.ctx.fillStyle = '#cccccc';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = '#666666';
            this.ctx.font = `${this.fontSize}px ${this.fontFamily}`;
            this.ctx.textAlign = 'center';
            this.ctx.fillText('Image Failed to Load', this.canvas.width / 2, this.canvas.height / 2);
        };
        img.src = url;
    }

    redraw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw background image
        if (this.image) {
            this.drawImageCentered();
        } else {
            this.ctx.fillStyle = '#f0f0f0';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }

        // Draw semi-transparent overlay for text readability (optional enhancement)
        // Draw text
        this.drawText();
    }

    drawImageCentered() {
        const canvas = this.canvas;
        const imgAspect = this.image.width / this.image.height;
        const canvasAspect = canvas.width / canvas.height;

        let drawWidth, drawHeight, x, y;

        if (imgAspect > canvasAspect) {
            // Image is wider
            drawHeight = canvas.height;
            drawWidth = drawHeight * imgAspect;
            x = (canvas.width - drawWidth) / 2;
            y = 0;
        } else {
            // Image is taller
            drawWidth = canvas.width;
            drawHeight = drawWidth / imgAspect;
            x = 0;
            y = (canvas.height - drawHeight) / 2;
        }

        this.ctx.drawImage(this.image, x, y, drawWidth, drawHeight);
    }

    drawText() {
        const padding = 20;
        const fontStyle = this.boldText ? 'bold ' : '';
        const font = `${fontStyle}${this.fontSize}px ${this.fontFamily}`;

        this.ctx.font = font;
        this.ctx.textAlign = 'center';
        this.ctx.lineWidth = this.strokeWidth;
        this.ctx.strokeStyle = '#000000';
        this.ctx.fillStyle = this.fontColor;

        // Top text
        if (this.topText) {
            const topY = padding + this.fontSize;
            this.drawTextWithStroke(this.topText, this.canvas.width / 2, topY);
        }

        // Bottom text
        if (this.bottomText) {
            const bottomY = this.canvas.height - padding;
            this.drawTextWithStroke(this.bottomText, this.canvas.width / 2, bottomY);
        }
    }

    drawTextWithStroke(text, x, y) {
        // Draw outline
        this.ctx.strokeStyle = '#000000';
        this.ctx.lineWidth = this.strokeWidth;
        this.ctx.strokeText(text, x, y);

        // Draw filled text
        this.ctx.fillStyle = this.fontColor;
        this.ctx.fillText(text, x, y);
    }

    downloadMeme() {
        const link = document.createElement('a');
        link.href = this.canvas.toDataURL('image/png');
        link.download = `meme-${Date.now()}.png`;
        link.click();
    }

    reset() {
        document.getElementById('topText').value = '';
        document.getElementById('bottomText').value = '';
        document.getElementById('fontSize').value = 50;
        document.getElementById('fontSizeValue').textContent = '50px';
        document.getElementById('fontColor').value = '#ffffff';
        document.getElementById('fontFamily').value = 'Impact';
        document.getElementById('strokeWidth').value = 3;
        document.getElementById('strokeWidthValue').textContent = '3px';
        document.getElementById('boldText').checked = false;
        document.getElementById('imageUpload').value = '';

        this.topText = '';
        this.bottomText = '';
        this.fontSize = 50;
        this.fontColor = '#ffffff';
        this.fontFamily = 'Impact';
        this.strokeWidth = 3;
        this.boldText = false;

        this.loadPresetImage('https://via.placeholder.com/800x600/4a90e2/ffffff?text=Your+Meme+Here');
    }
}

// Initialize the meme generator when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MemeGenerator();
});
