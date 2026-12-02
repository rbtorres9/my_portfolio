console.info(`${document.title} has been loaded successfully.`);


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
const click_caption = document.getElementById('click-caption');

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

  click_caption.hidden = false;

}


/* 
personal.html
Hobbies
Card Toggle Filters
*/
const container = document.getElementById('card-container');
const controls = document.querySelector('.filter-controls');

if (container && controls) {
  const buttons = controls.querySelectorAll('[data-filter]');
  // selects cards with "data-category" label 
  // i.e. <article class="card" data-category="Music">

  const summaryCards = container.querySelectorAll('.card[data-category]');

  // create card for containing subcategories
  // category: Music, Games - Selected from the toggle
  // card-header -> [ card-title = content-label ]
  //                [ -------------------------- ]
  // card-body   -> [ ul                         ]
  //                [    items as li             ]
  function createCard(category, title, items) {

    // create card layout
    const card = document.createElement('article');
    card.className = 'card';
    // makes data-detail "label" for the card
    // "category" cards would have data-category="..."
    // "subcategory" cards would have data-detail="..."
    card.dataset.detail = category;
    // hidden by default
    card.hidden = true;

    const header = document.createElement('div');
    header.className = 'card-header';
    const heading = document.createElement('h3');
    heading.className = 'card-title';
    heading.textContent = title;
    header.append(heading);

    const body = document.createElement('div');
    body.className = 'card-body';
    const list = document.createElement('ul');
    items.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      list.append(li);
    });
    body.append(list);

    card.append(header, body);
    return card;
  }


  // category card -> subcategory card happens here
  summaryCards.forEach(summary => {
    const category = summary.dataset.category;

    // selects each card-content list from category card
    summary.querySelectorAll('.card-content li').forEach(line => {
      const label = line.querySelector('.content-label');
      if (!label) return;

      // trims out special characters from the content-label
      // "Instruments:" -> "Instruments"
      // this becomes the card-title inside the card-header
      const title = label.textContent.replace(/:\s*$/, '').trim();
      // example line: "Instruments: Guitar, Piano"
      // .slice("Instruments:".length) -> " Guitar, Piano"
      // .split(',') -> [ " Guitar", " Piano" ]
      // .map(item => item.trim()) -> [ " Guitar".trim(), " Piano".trim() ]
      // .filter(Boolean): drops empty strings
      const items = line.textContent
        .slice(label.textContent.length)
        .split(',')
        .map(item => item.trim())
        .filter(Boolean);

      // inserts the data extracted from above into a card generator function (they are hidden by default)
      container.append(createCard(category, title, items));
    });
  });

  // selects the new cards with "label" "data-detail"
  const detailCards = container.querySelectorAll('.card[data-detail]');

  function setFilter(category) {
    let showAll;
    if (category === 'All') {
      showAll = true;
    } else {
      showAll = false;
    }

    // show all cards when All is active tiggle (showAll = true -> hidden = false) 
    summaryCards.forEach(card => {
      card.hidden = !showAll;
    });

    // set hidden state of "data-detail" cards according to category
    detailCards.forEach(card => {
      if (card.dataset.detail === category) {
        card.hidden = false;
      } else {
        card.hidden = true;
      }
    });

    buttons.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === category));
    });
  }

  // add event listener on the filter-controls
  // if btn is clicked, run setFilter function with data-filter="<category>"
  controls.addEventListener('click', event => {
    const btn = event.target.closest('[data-filter]');
    if (btn) {
      setFilter(btn.dataset.filter);
    }

  });

  controls.hidden = false;
}



// index.html
// '▼' Symbol that works as a show/hide toggle button (in-line with the list)
// becomes '&#9650;' when list is collapsed

const EXPAND_SYMBOL = "&#9650;"
const COLLAPSED_SYMBOL = "&#9660;"
document.querySelectorAll(".list-toggle").forEach((toggle) => {
  const parentLi = toggle.closest("li");
  const subList = parentLi?.querySelector(":scope > ul");
  if (!subList) return;


  function syncToggleState() {
      toggle.innerHTML = subList.hidden ? COLLAPSED_SYMBOL : EXPAND_SYMBOL;
  }
  // Reveal toggle when JS is active and a nested <ul> exists
  toggle.hidden = false;
  syncToggleState();

  toggle.addEventListener("click", (event) => {
    const isHidden = subList.hidden;
    subList.hidden = !isHidden;
    syncToggleState();

  });
});


