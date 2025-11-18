// Salon Theme Animation
const canvas = document.getElementById('salonCanvas');
const ctx = canvas.getContext('2d');

let salonItems = [];
let animationFrameId;

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Salon Item class
class SalonItem {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 20 + 15;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.opacity = Math.random() * 0.4 + 0.3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        
        const types = ['scissors', 'comb', 'dryer', 'sparkle', 'mirror', 'brush'];
        this.type = types[Math.floor(Math.random() * types.length)];
        
        const colors = [
            'rgba(255, 192, 203, ',
            'rgba(218, 165, 32, ',
            'rgba(192, 192, 192, ',
            'rgba(147, 112, 219, ',
            'rgba(255, 215, 0, ',
            'rgba(255, 182, 193, '
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.x > canvas.width + 50) this.x = -50;
        if (this.x < -50) this.x = canvas.width + 50;
        if (this.y > canvas.height + 50) this.y = -50;
        if (this.y < -50) this.y = canvas.height + 50;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;

        switch(this.type) {
            case 'scissors': this.drawScissors(); break;
            case 'comb': this.drawComb(); break;
            case 'dryer': this.drawDryer(); break;
            case 'sparkle': this.drawSparkle(); break;
            case 'mirror': this.drawMirror(); break;
            case 'brush': this.drawBrush(); break;
        }

        ctx.restore();
    }

    drawScissors() {
        const size = this.size;
        ctx.strokeStyle = this.color + this.opacity + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-size/4, -size/2);
        ctx.lineTo(size/4, size/2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(size/4, -size/2);
        ctx.lineTo(-size/4, size/2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-size/4, -size/2, size/6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(size/4, -size/2, size/6, 0, Math.PI * 2);
        ctx.stroke();
    }

    drawComb() {
        const size = this.size;
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.fillRect(-size/6, -size/2, size/3, size/4);
        for(let i = 0; i < 7; i++) {
            const x = -size/3 + (i * size/10);
            ctx.fillRect(x, -size/4, size/20, size/2);
        }
    }

    drawDryer() {
        const size = this.size;
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.strokeStyle = this.color + this.opacity + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -size/4, size/3, size/2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, size/4, size/4, 0, Math.PI);
        ctx.stroke();
    }

    drawSparkle() {
        const size = this.size;
        ctx.strokeStyle = this.color + this.opacity + ')';
        ctx.lineWidth = 2;
        for(let i = 0; i < 4; i++) {
            ctx.save();
            ctx.rotate((Math.PI / 2) * i);
            ctx.beginPath();
            ctx.moveTo(0, -size/2);
            ctx.lineTo(0, size/2);
            ctx.stroke();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(0, 0, size/8, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.fill();
    }

    drawMirror() {
        const size = this.size;
        ctx.strokeStyle = this.color + this.opacity + ')';
        ctx.fillStyle = this.color + (this.opacity * 0.3) + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -size/6, size/2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.fillRect(-size/12, size/6, size/6, size/3);
    }

    drawBrush() {
        const size = this.size;
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.strokeStyle = this.color + this.opacity + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -size/4, size/3, size/2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-size/12, size/6, size/6, size/3);
        ctx.strokeStyle = this.color + (this.opacity * 0.6) + ')';
        for(let i = 0; i < 5; i++) {
            const x = -size/4 + (i * size/8);
            ctx.beginPath();
            ctx.moveTo(x, -size/4);
            ctx.lineTo(x, -size/6);
            ctx.stroke();
        }
    }
}

// Initialize salon items
function initSalonItems() {
    salonItems = [];
    const itemCount = Math.floor((canvas.width * canvas.height) / 25000) + 20;
    for (let i = 0; i < itemCount; i++) {
        salonItems.push(new SalonItem());
    }
}

// Animation loop
function animate() {
    ctx.fillStyle = 'rgba(3, 7, 18, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    salonItems.forEach(item => {
        item.update();
        item.draw();
    });

    // Draw connections
    salonItems.forEach((itemA, indexA) => {
        salonItems.slice(indexA + 1).forEach(itemB => {
            const dx = itemA.x - itemB.x;
            const dy = itemA.y - itemB.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.strokeStyle = `rgba(255, 215, 0, ${0.08 * (1 - distance / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(itemA.x, itemA.y);
                ctx.lineTo(itemB.x, itemB.y);
                ctx.stroke();
            }
        });
    });

    animationFrameId = requestAnimationFrame(animate);
}

// Mouse interaction
function handleMouseMove(e) {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    salonItems.forEach(item => {
        const dx = item.x - mouseX;
        const dy = item.y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
            const angle = Math.atan2(dy, dx);
            const force = (120 - distance) / 120;
            item.x += Math.cos(angle) * force * 3;
            item.y += Math.sin(angle) * force * 3;
            item.rotation += force * 0.1;
        }
    });
}

// Initialize
resizeCanvas();
initSalonItems();
animate();

// Event listeners
window.addEventListener('resize', () => {
    resizeCanvas();
    initSalonItems();
});
window.addEventListener('mousemove', handleMouseMove);

