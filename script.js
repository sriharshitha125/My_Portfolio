const words = ["SOFTWARE ENGINEER ", "DATA ANALYST ", "WEB DEVELOPER "];

let i = 0;          // word index
let j = 0;          // letter index
let isDeleting = false;

function type() {
  const typingEl = document.getElementById("typing");
  const currentWord = words[i];

  if (isDeleting) {
    typingEl.textContent = currentWord.substring(0, j--);
  } else {
    typingEl.textContent = currentWord.substring(0, j++);
  }

  // ✅ When word is fully typed
  if (!isDeleting && j === currentWord.length) {
    isDeleting = true;
    setTimeout(type, 1000); // 👈 wait BEFORE deleting
    return;
  }

  // ✅ When word is fully deleted
  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
    setTimeout(type, 200); // 👈 small pause before next word
    return;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}
type();




function showPage(pageId) {

  // 🔹 Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.style.display = 'none';
    page.classList.remove('animate');
  });

  const selectedPage = document.getElementById(pageId);

  // 🔹 Show selected page
  selectedPage.style.display = "flex";

  // 🔁 Restart animation
  void selectedPage.offsetWidth;
  selectedPage.classList.add('animate');

  // 🔥 UPDATE ACTIVE NAV LINK
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
  });

  // find clicked link and activate it
  const activeLink = document.querySelector(`nav a[onclick="showPage('${pageId}')"]`);
  if(activeLink){
    activeLink.classList.add('active');
  }
}
