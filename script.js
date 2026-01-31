/* HERO */
document.addEventListener('DOMContentLoaded', function(){
  const texts = [
  "Computer Science Graduate",
  "IT Instructor",
  "Web & Software Enthusiast"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;
const typingText = document.getElementById("typingText");

function typeLoop() {
  const current = texts[textIndex];

  if (!deleting) {
    typingText.textContent = current.slice(0, charIndex++);
    if (charIndex > current.length) {
      deleting = true;
      setTimeout(typeLoop, 1000);
      return;
    }
  } else {
    typingText.textContent = current.slice(0, charIndex--);
    if (charIndex < 0) {
      deleting = false;
      textIndex = (textIndex + 1) % texts.length;
      charIndex = 0;
    }
  }
  setTimeout(typeLoop, deleting ? 50 : 100);
}
typeLoop();

});

/* ABOUT READ MORE */
function toggleAbout() {
  const content = document.getElementById("aboutMore");
  const btn = document.getElementById("aboutBtn");

  content.classList.toggle("open");

  if (content.classList.contains("open")) {
    btn.textContent = "Read Less";
  } else {
    btn.textContent = "Read More";
  }
}


/* EXPERIENCE CARD TOGGLE */
function toggleCard(button) {
  const card = button.parentElement;
  const isOpen = card.classList.toggle("open");

  if (isOpen) {
    button.textContent = "Read Less";
  } else {
    button.textContent = "Read More";
  }
}

