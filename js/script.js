console.log(`${document.title} has been loaded successfully.`);



// contact.html
const form = document.getElementById('message-form');
const message = document.getElementById('responseMessage');

if (form && message) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        message.textContent = "Submitted!";
    });

};


/* Sticky Nav Bar Behaviour */ 

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded');
  const nav = document.getElementById('site-nav');
  const dismissBtn = document.getElementById('disable-btn');
  
  nav && console.log("Navigation bar is detected.");
  dismissBtn && console.log("X button is detected.");

  if (!nav || !dismissBtn) return;

  // Track if sticky mode is currently active
  window.addEventListener('scroll', () => {
    // If user has dismissed sticky mode for this session, do nothing
    if (nav.classList.contains('unpinned')) return;

    // Check if nav has scrolled to top edge (active sticky state)
    if (window.scrollY > 100) {
      nav.classList.add('is-sticky');
    } else {
      nav.classList.remove('is-sticky');
    }
  });

  // Handle "X" button click
  dismissBtn.addEventListener('click', () => {
    // Disable sticky behavior and revert back to normal flow position
    nav.classList.add('unpinned');
    nav.classList.remove('is-sticky');
  });
});


