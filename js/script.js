// 1. Keep the footer year up to date
const copyright = document.querySelector('.copyright span');
if (copyright) {
  copyright.textContent = `© ${new Date().getFullYear()} PakConsultant. Student project website.`;
}

// 2. "Back to top" button on every page
const topButton = document.createElement('button');
topButton.type = 'button';
topButton.className = 'btn';
topButton.textContent = 'Back to top';
topButton.style.cssText = 'position:fixed;right:20px;bottom:20px;display:none;cursor:pointer;z-index:100';
document.body.appendChild(topButton);

window.addEventListener('scroll', () => {
  topButton.style.display = window.scrollY > 300 ? 'block' : 'none';
});
topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 3. "Get Started" button (Universities page)
const startButton = document.getElementById('get-started');
if (startButton) {
  startButton.addEventListener('click', () => {
    window.location.href = 'admission.html';
  });
}

// 4. Demo enquiry form (Contact page)
const form = document.querySelector('.form');
if (form) {
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  form.appendChild(status);

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // stop the page from reloading
    const name = document.getElementById('name').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || message.length < 10) {
      status.textContent = 'Please enter your name and a question of at least 10 characters.';
      return;
    }
    status.textContent = `Thank you, ${name}! This is a demo form, so no message was sent.`;
    form.reset();
  });
}
