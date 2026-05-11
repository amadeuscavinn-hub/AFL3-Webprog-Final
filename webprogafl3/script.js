//textting effect
const textElement = document.getElementById('typing-text');
const phrases = ['| TECH ENTHUSIAST |', '| FUTURE INNOVATOR |', '| AI EXPLORER |', '| IMT STUDENT |'];
let phraseIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < phrases[phraseIndex].length) {
        textElement.textContent += phrases[phraseIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        textElement.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 500);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    type();
});

const phrase2 = "“Success is not the key to happiness. Happiness is the key to success. If you love what you are doing, you will be successful.”";
let charIndex2 = 0;
let typingTimer;

function type2() {
    const textElement2 = document.getElementById('typing-text2');
    
    if (textElement2 && charIndex2 < phrase2.length) {
        textElement2.textContent += phrase2.charAt(charIndex2);
        charIndex2++;
        typingTimer = setTimeout(type2, 15); 
    }
}

document.addEventListener('DOMContentLoaded', () => {
    charIndex2 = 0; 
    type2();
});








//Nav Scroll Effect
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('nav-scrolled');
    } else {
        nav.classList.remove('nav-scrolled');
    }
});







const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');

if (modal) {
    document.querySelectorAll('.gallery-item').forEach(img => {
        img.onclick = () => {
            modal.classList.remove('hidden');
            modalImg.src = img.querySelector('img').src;
        };
    });

    modal.onclick = () => {
        modal.classList.add('hidden');
    };
}




//Scrool effect
function scrollToProjects() {
      document.getElementById("Projects-section").scrollIntoView({
        behavior: "smooth"
      });
}

function scrollToContact() {
      document.getElementById("contact-section").scrollIntoView({
        behavior: "smooth"
      });
}

const menuBtn = document.getElementById('Hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

function closeMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.add('hidden');
}