window.addEventListener('load', () => {
    
    const frame = document.querySelector('.frame');
    if (frame) {
        const frameObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    frame.style.animation = 'frame 1s ease-in forwards';
                }
            });
        });
        frameObserver.observe(frame);
    }


    const elements = document.querySelectorAll('.animate');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    });
    elements.forEach(el => observer.observe(el));


    if (localStorage.getItem('formSent')) {
        const msg = document.createElement('div');
        msg.innerText = 'Сообщение отправлено!';
        msg.style.cssText =  `
            background: #34547A;
            color: white;
            text-align: center;
            padding: 15px;
            font-size: 16px;
        `;
        document.body.prepend(msg);
        localStorage.removeItem('formSent');setTimeout(() => {
    msg.style.transition = 'opacity 1s ease';
    msg.style.opacity = '0';
    setTimeout(() => msg.remove(), 1000);
}, 3000);
    }

    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', () => {
            localStorage.setItem('formSent', 'true');
        });
    }
});

function openVideo() {
    document.getElementById('videoOverlay').style.display = 'block';
    document.getElementById('myVideo').play();
}

function closeVideo() {
    document.getElementById('videoOverlay').style.display = 'none';
    document.getElementById('myVideo').pause();
}