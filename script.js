document.getElementById('start-button').addEventListener('click', () => {
    const music = document.getElementById('background-music');
    const carousel = document.getElementById('carousel');

    music.play();
    carousel.classList.remove('hidden');
    startImageCarousel();
    setInterval(createHeart, 300);

    setTimeout(() => {
        typeRomanticText();
    }, 3000);
});

function startImageCarousel() {
    const track = document.querySelector('.carousel-track');
    const images = document.querySelectorAll('.carousel-track img');
    let index = 0;

    setInterval(() => {
        index = (index + 1) % images.length;
        track.style.transform = `translateX(-${index * 100}%)`;
    }, 5000);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.getElementById('hearts').appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

function typeRomanticText() {
    const text = `Desde que você entrou na minha vida, Julia, tudo ganhou novas cores.  
O sol parece mais quente, a brisa mais suave, e até os dias cinzentos carregam um pouco de luz quando penso em você. 🌸

Cada sorriso seu é um verso que quero guardar,  
cada olhar seu é uma estrela que ilumina meus pensamentos mais profundos. ✨

Você é o meu porto seguro em meio às tempestades,  
a calma que acalma meu coração inquieto,  
o motivo pelo qual meus sonhos ganham vida e meus pensamentos se tornam doces. 💖

Com você, até o silêncio tem um som especial,  
e cada momento simples se transforma em poesia.  
Não sei como agradecer ao universo por ter cruzado nossos caminhos,  
mas prometo cuidar de você com todo o carinho que cabe no meu peito. 🌷

Obrigado por existir, por ser a razão de tantos sorrisos,  
e por me ensinar que o amor pode ser leve, profundo e infinito ao mesmo tempo. 💞`;
    
    const container = document.getElementById('romantic-text');
    container.classList.remove('hidden');
    container.innerHTML = ''; // limpa texto antes de começar
    let i = 0;
    const speed = 50;

    function type() {
        if (i < text.length) {
            container.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            setTimeout(() => {
                document.getElementById('love-form').classList.remove('hidden');
                document.getElementById('love-form').scrollIntoView({ behavior: 'smooth' });
            }, 1000);
        }
    }

    type();
}

// SIM — mostra mensagens + imagens românticas com animação suave e maior tamanho
document.getElementById('yes-button').addEventListener('click', () => {
    document.getElementById('love-form').classList.add('hidden');
    const container = document.getElementById('love-response');
    container.classList.remove('hidden');
    container.innerHTML = '';

    const messages = [
        "Sabia que você diria sim... 💖",
        "Porque o destino sempre sorri quando nossos corações se encontram. ✨",
        "Você é meu lugar seguro, meu riso favorito e meu sonho mais bonito. 🌷",
        "Prometo cuidar do seu coração como se fosse o meu. 💞",
        "Agora é oficial: nós dois contra o mundo, pra sempre. 💕"
    ];

    const images = [
        container.dataset.img1,
        container.dataset.img2,
        container.dataset.img3,
        container.dataset.img4,
        container.dataset.img5
    ];

    // Função de digitação romântica
    function typeMessage(message, targetDiv, callback) {
        let i = 0;
        const speed = 40;
        targetDiv.innerHTML = ''; // limpa antes de digitar
        function type() {
            if (i < message.length) {
                targetDiv.innerHTML += message.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) callback();
        }
        type();
    }

    // Exibir mensagens e imagens gradualmente
    messages.forEach((msg, i) => {
        setTimeout(() => {
            const msgDiv = document.createElement('div');
            msgDiv.style.color = '#ffe6e6';
            msgDiv.style.fontFamily = "'Dancing Script', cursive";
            msgDiv.style.fontSize = '28px';
            msgDiv.style.marginTop = '25px';
            msgDiv.style.marginBottom = '30px'; // espaçamento extra entre blocos
            msgDiv.style.opacity = '0';
            msgDiv.style.transition = 'opacity 1s ease';

            const img = document.createElement('img');
            img.src = images[i];
            img.style.width = '420px'; // fotos maiores
            img.style.maxWidth = '90%'; // responsivo
            img.style.borderRadius = '20px';
            img.style.marginTop = '20px';
            img.style.boxShadow = '0 8px 25px rgba(255, 80, 120, 0.4)';
            img.style.opacity = '0';
            img.style.transition = 'opacity 1.5s ease, transform 6s ease';
            img.style.transform = 'scale(1.05)';

            container.appendChild(msgDiv);
            container.appendChild(img);

            setTimeout(() => {
                msgDiv.style.opacity = '1';
                typeMessage(msg, msgDiv, () => {
                    img.style.opacity = '1';
                    img.style.transform = 'scale(1)';
                });
                container.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }, i * 5000); // intervalo de 5s entre mensagens
    });
});

// NÃO — mostra mensagens + imagens maiores com animação e digitação suave
document.getElementById('no-button').addEventListener('click', () => {
    document.getElementById('love-form').classList.add('hidden');
    const container = document.getElementById('sad-cat');
    container.classList.remove('hidden');
    container.innerHTML = '';

    const messages = [
        "Mesmo que você diga não... 💔",
        "Ainda assim, você é a razão de um sorriso bobo meu. 😊",
        "Porque quando penso em você, o coração acelera. 💞",
        "E, no fundo, eu sei... você também sente algo. 🌹",
        "Então, deixa eu te amar só mais um pouquinho? 💖"
    ];

    const images = [
        container.dataset.img1,
        container.dataset.img2,
        container.dataset.img3,
        container.dataset.img4,
        container.dataset.img5
    ];

    function typeMessage(message, targetDiv, callback) {
        let i = 0;
        const speed = 40;
        targetDiv.innerHTML = '';
        function type() {
            if (i < message.length) {
                targetDiv.innerHTML += message.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) callback();
        }
        type();
    }

    messages.forEach((msg, i) => {
        setTimeout(() => {
            const msgDiv = document.createElement('div');
            msgDiv.style.color = '#ffd4d4';
            msgDiv.style.fontFamily = "'Dancing Script', cursive";
            msgDiv.style.fontSize = '26px';
            msgDiv.style.marginTop = '25px';
            msgDiv.style.marginBottom = '30px'; // espaço extra
            msgDiv.style.opacity = '0';
            msgDiv.style.transition = 'opacity 1s ease';

            const img = document.createElement('img');
            img.src = images[i];
            img.style.width = '420px';
            img.style.maxWidth = '90%';
            img.style.borderRadius = '20px';
            img.style.marginTop = '20px';
            img.style.boxShadow = '0 6px 20px rgba(0,0,0,0.5)';
            img.style.opacity = '0';
            img.style.transition = 'opacity 1.5s ease, transform 6s ease';
            img.style.transform = 'scale(1.05)';

            container.appendChild(msgDiv);
            container.appendChild(img);

            setTimeout(() => {
                msgDiv.style.opacity = '1';
                typeMessage(msg, msgDiv, () => {
                    img.style.opacity = '1';
                    img.style.transform = 'scale(1)';
                });
                container.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }, i * 5000);
    });
});


