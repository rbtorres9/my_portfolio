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


/* 
personal.html
Hobbies
Card Toggle Filters
*/
let container;
try {
  container = document.getElementById('card-container');
} catch (error) {
  console.error(error.message);
}

if (container) {
  const categoriesData = [
    {
      category: 'Music', subcategories: [
        { name: 'Instruments', items: ['Guitar', 'Piano'] },
        { name: 'Genres', items: ['Jazz', 'Classical', 'Pop', 'Rock']},
      ]
    },
    {
      category: 'Games', subcategories: [
        { name: 'Current Games', items: ['DOTA2', 'WWM', 'LOA', 'WUWA'] },
        { name: 'Genres', items: ['MOBA', 'MMORPG', 'FPS', 'Anime-style', 'Gacha']},
      ]
    }
  ];

  const filter_controls = { active: 'All' };    // JS render function applier
  const filterButtons = document.querySelectorAll("[data-filter]");   // CSS active filter applier


  function renderCards() {
    let cardsToRender = [];

    if (filter_controls.active === 'All') {
      cardsToRender = categoriesData.map (cat => {
        const bodyItems = cat.subcategories.map(sub => {
          return `<li><strong>${sub.name}:</strong> ${sub.items.join(', ')}</li>`
        }).join('');

        return { card_title: cat.category, card_body: `<ul>${bodyItems}</ul>` };
      });
    } 
    else {
        const selectedCategory = categoriesData.find(cat => cat.category === filter_controls.active);

        if (selectedCategory) {
          cardsToRender = selectedCategory.subcategories.map(sub => {
            const listItems = sub.items.map(item => `<li>${item}</li>`).join('');

            return {card_title: sub.name, card_body: `<ul>${listItems}</ul>`};
          });
        }
    }

    container.innerHTML = cardsToRender.map(card => `
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">${card.card_title}</h3>
        </div>
        <div class="card-body">
          ${card.card_body}
        </div>
      </article>
    `).join('');
  }

  // By default, "Enable" 'All' toggle button
  renderCards();

  // when filters are pressed
  function setFilter(selectedFilter) {
    filter_controls.active = selectedFilter;

    filterButtons.forEach(button => {
      const buttonFilter = button.dataset.filter || button.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
      button.setAttribute('aria-pressed', buttonFilter === selectedFilter ? 'true' : 'false');
    });

    renderCards();
  }

}
