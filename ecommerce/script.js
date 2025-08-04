// Hamburger toggle
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('active');
});

// Swiper init
const swiper = new Swiper('.mySwiper', {
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});


const categorySwiper = new Swiper(".categorySwiper", {
  slidesPerView: 4,
  spaceBetween: 30,
  loop: true,
  navigation: {
    nextEl: ".category-next",
    prevEl: ".category-prev",
  },
  breakpoints: {
    1024: {
      slidesPerView: 4
    },
    768: {
      slidesPerView: 2
    },
    480: {
      slidesPerView: 1
    }
  }
});

const productSwiper = new Swiper(".productSwiper", {
  slidesPerView: 4,
  spaceBetween: 30,
  loop: true,
  navigation: {
    nextEl: ".product-next",
    prevEl: ".product-prev",
  },
  breakpoints: {
    1200: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    0: {
      slidesPerView: 2,
      spaceBetween: 15,
    },
  }
});


// Quantity Button Logic
document.querySelectorAll('.product-card').forEach(card => {
  const input = card.querySelector('input[type="number"]');
  const plus = card.querySelector('.plus');
  const minus = card.querySelector('.minus');

  plus.addEventListener('click', () => {
    input.value = parseInt(input.value) + 1;
  });

  minus.addEventListener('click', () => {
    if (parseInt(input.value) > 1) {
      input.value = parseInt(input.value) - 1;
    }
  });
});

// Countdown timer (example: ends in 3 days from now)
function initializeCountdown(endDateStr) {
  const endDate = new Date(endDateStr).getTime();

  const update = () => {
    const now = Date.now();
    const diff = endDate - now;

    if (diff <= 0) {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
      clearInterval(interval);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  };

  update();
  const interval = setInterval(update, 1000);
}

// Example: offer ends in 72 hours from load
const threeDaysLater = new Date(Date.now() + 72 * 60 * 60 * 1000);
initializeCountdown(threeDaysLater.toISOString());

// Back to top smooth scroll
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const chatToggle = document.getElementById('chatToggle');
const chatbot = document.getElementById('chatbot');
const closeChat = document.getElementById('closeChat');
const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const chatBody = document.getElementById('chatBody');

chatToggle.addEventListener('click', () => {
  chatbot.style.display = 'flex';
  chatToggle.style.display = 'none';
});

closeChat.addEventListener('click', () => {
  chatbot.style.display = 'none';
  chatToggle.style.display = 'block';
});

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  appendMessage(message, 'user');
  userInput.value = '';
  appendMessage('Typing...', 'bot');

  fetch('chatbot.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'message=' + encodeURIComponent(message)
  })
    .then(res => res.text())
    .then(response => {
      // Remove the "Typing..." message
      const typingMsg = chatBody.querySelector('.bot-message:last-child');
      typingMsg.remove();

      appendMessage(response, 'bot');
    })
    .catch(() => {
      appendMessage("Sorry, I couldn't connect to the server.", 'bot');
    });
}

function appendMessage(msg, type) {
  const el = document.createElement('div');
  el.className = type === 'user' ? 'user-message' : 'bot-message';
  el.textContent = msg;
  chatBody.appendChild(el);
  chatBody.scrollTop = chatBody.scrollHeight;
}




