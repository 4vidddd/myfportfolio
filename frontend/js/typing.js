const heroText = document.querySelector('.hero p');
const text = "Full-Stack Developer | Cybersecurity | Trading Systems";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    heroText.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100); // speed of typing
  }
}

window.onload = typeEffect;
