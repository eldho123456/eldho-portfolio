window.addEventListener("DOMContentLoaded", () => {

    const elements = document.querySelectorAll(".hidden");

    function reveal() {
        elements.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) {
                el.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", reveal);
    reveal();

    const toggleBtn = document.getElementById("toggle");

    if (toggleBtn) {
        toggleBtn.onclick = () => {
            document.body.classList.toggle("dark");
        };
    }

    const canvas = document.getElementById("bg");

    if (canvas) {
        const ctx = canvas.getContext("2d");

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particles = Array.from({length: 50}, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2,
            speed: Math.random() * 0.5 + 0.2
        }));

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.y += p.speed;
                if (p.y > canvas.height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = "gray";
                ctx.fill();
            });

            requestAnimationFrame(animate);
        }

        animate();
    }

});