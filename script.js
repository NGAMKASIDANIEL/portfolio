
/* =================================
   1. AUTOMATIC FOOTER YEAR
================================= */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* =================================
   2. MOBILE NAVIGATION
================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");

  menuBtn.textContent = isOpen ? "✕" : "☰";

  menuBtn.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuBtn.textContent = "☰";

    menuBtn.setAttribute("aria-expanded", "false");

  });

});


/* =================================
   3. GALLERY LIGHTBOX
================================= */

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightboxImg");

const lightboxCaption =
  document.getElementById("lightboxCaption");

const closeLightbox =
  document.getElementById("closeLightbox");


// Open image

document.querySelectorAll(".gallery-grid img").forEach((img) => {

  img.addEventListener("click", () => {

    lightboxImg.src = img.src;

    lightboxImg.alt = img.alt;

    const caption = img.parentElement.querySelector("figcaption");

    lightboxCaption.textContent = caption
      ? caption.textContent
      : img.alt;

    lightbox.hidden = false;

    document.body.style.overflow = "hidden";

    closeLightbox.focus();

  });

});


// Close image

function hideLightbox() {

  lightbox.hidden = true;

  lightboxImg.src = "";

  document.body.style.overflow = "";

}


// Close button

closeLightbox.addEventListener("click", hideLightbox);


// Close when clicking outside the image

lightbox.addEventListener("click", (event) => {

  if (event.target === lightbox) {

    hideLightbox();

  }

});


// Close using Escape key

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape" && !lightbox.hidden) {

    hideLightbox();

  }

});


/* =================================
   4. CONTACT FORM
================================= */

const contactForm = document.getElementById("contactForm");

const feedback = document.getElementById("formFeedback");


contactForm.addEventListener("submit", (event) => {

  event.preventDefault();

  // Get visitor information

  const name =
    document.getElementById("senderName").value.trim();

  const email =
    document.getElementById("senderEmail").value.trim();

  const subject =
    document.getElementById("senderSubject").value.trim();

  const message =
    document.getElementById("senderMsg").value.trim();


  // Validate the form

  if (!name || !email || !subject || !message) {

    feedback.textContent =
      "Please complete all fields before submitting.";

    return;

  }


  // Check email format

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {

    feedback.textContent =
      "Please enter a valid email address.";

    return;

  }


  // Prepare email subject

  const emailSubject = encodeURIComponent(
    subject
  );


  // Prepare email message

  const emailBody = encodeURIComponent(

    "Hello Daniel,\n\n" +

    "You have received a new message from your portfolio.\n\n" +

    "Name: " + name + "\n" +

    "Email: " + email + "\n\n" +

    "Message:\n" + message

  );


  // Show feedback

  feedback.textContent =
    "Opening your email application...";


  // Open visitor's email application

  window.location.href =

    "mailto:danielngamkasi@gmail.com" +

    "?subject=" + emailSubject +

    "&body=" + emailBody;

});
