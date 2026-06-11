const scene = document.querySelector('.scene');
const orb = document.querySelector('.orb');

let position = 0;
let speed = 6;

function animate() {
    position += speed;

    orb.style.transform = `translateX(${position}px)`;

    const maxPosition = scene.clientWidth - orb.clientWidth;

    if(position >= maxPosition || position <= 0) {
        speed = -speed;
    }

    requestAnimationFrame(animate);
}

animate();