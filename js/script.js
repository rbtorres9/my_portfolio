console.log(`${document.title} has been loaded successfully.`);


document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded');
});

// contact.html
const form = document.getElementById('message-form');
const message = document.getElementById('responseMessage');

if (form && message) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        message.textContent = "Submitted!";
    });
};



  nav = document.getElementById('site-nav');
  const dismissBtn = document.getElementById('disable-btn');
  
  /* Sticky Nav Bar Behaviour */ 
  (nav ? console.log("Navigation bar is detected for use in Sticky Nav Bar Behaviour") : console.log("error nav bar"));
  (dismissBtn ? console.log("X button is detected for use in Sticky Nav Bar Behaviour"): console.log("eror X button"));

  function sticky_nav(nav, btn) {
    if (!nav || !btn) return;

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
  }





/* NAV BAR COLLAPSE/EXPAND BEHAVIOUR */
nav && console.log("Nav bar is detected for use in collapse/expand behaviour.");


