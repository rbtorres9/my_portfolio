console.info(`${document.title} has been loaded successfully.`);



// contact.html
let form, message;
try {
  form = document.getElementById('message-form');
  message = document.getElementById('responseMessage');
} catch (error) {
    console.error(error.message);
}  

if (form && message) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        message.textContent = "Submitted!";
    });
  }


/* Sticky Nav Bar Behaviour */ 
let nav, dismissBtn;
try {
  nav = document.getElementById('site-nav');
  dismissBtn = document.getElementById('disable-btn');

  (nav ? console.info("Navigation bar is detected for use in Sticky Nav Bar Behaviour") : console.log("error nav bar"));
  (dismissBtn ? console.info("X button is detected for use in Sticky Nav Bar Behaviour"): console.log("eror X button"));
} catch (error) {
  console.error(error.message);
}

if (nav && dismissBtn) { 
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

    console.log("Pinned nav bar disabled. Refresh the page to restore the behviour.")
  });
}


/* IMAGE SWITCH BEHAVIOUR */

const image = document.getElementById('toggle-img');
const caption = document.getElementById('figure-caption');

if (image) {
  const image1 = 'images/rat.jpg';
  const image2 = 'images/rat-surprise.jpg';
  const orig_caption = caption ? caption.innerHTML : '';

  image.addEventListener('click', () => {
    if (image.src.includes('rat.jpg')) {
      image.src = image2;
      caption.innerHTML = 'SURPRISE!!! <a href=\"https://www.pinterest.com/pin/adorable-marty-mouse-surprises-everyone--430797520596942232/\" target=\"_blank\" rel=\"noopener noreferrer\"> Source <\/a> <p>Click again to restore to previous image. <\/p>';
    } else {
      image.src = image1;
      caption.innerHTML = orig_caption;
    }
  });
}