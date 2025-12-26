// hamburger
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
    hamburger.classList.toggle('active');
});
// Close mobile nav when a nav link is clicked
const navLinks = document.querySelectorAll('#nav a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');       // hide nav
        hamburger.classList.remove('active'); // reset hamburger icon
    });
});


// Contact form JavaScript
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent default form submission

    // Get form values
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (name && email && message) {
        // For now, just show a message (replace with email API later)
        formMessage.textContent = `Thank you, ${name}! Your message has been sent.`;
        contactForm.reset();
    } else {
        formMessage.textContent = 'Please fill in all fields.';
    }
});
