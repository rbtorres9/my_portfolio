// contact.html

// 'Leave a message' form
let form, message;
try {
  form = document.getElementById('message-form');
  message = document.getElementById('responseMessage');
} catch (error) {
  console.error(error.message);
}  

if (form && message) {
    form.addEventListener('submit', async function(event) {
        event.preventDefault();
        message.textContent = "Sending...";
        try {
          const response = await fetch(form.action, {
            method: 'POST', body: new URLSearchParams(new FormData(form)), 
            headers: { Accept: "application/json", },
          });
          if (!response.ok) {
            throw new Error(`${response.status}`);
          }
          message.textContent = "Submitted!";
          form.reset();
        }
        catch (error) {
          console.error(error.message);
          message.textContent = "The message was not sent. Please try again.";
        }
    });
  }


// --- Email list Click-on-copy behaviour ---

// controlled through X button
let enableCopyOnClick = true;

const list = document.getElementById("my-emails")


// Tooltip when the emails are clicked and copied to clipboard
const hintText = "Click to copy";
const btnHintText = "Click to disable click-on-copy";
const tooltip = document.createElement("div");
tooltip.className = "copy-tooltip";
document.body.appendChild(tooltip);

let hideTimeout;
let hoverTimeout;

function hideTooltip() {
  clearTimeout(hideTimeout);
  tooltip.classList.remove("show");
}

function showTooltip(x, y, text, duration) {
  clearTimeout(hideTimeout)
  tooltip.textContent = text;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
  tooltip.classList.add("show");
  if (duration) {
    hideTimeout = setTimeout(hideTooltip, duration);
  }
}

function cancelHint() {
  clearTimeout(hoverTimeout);
  if (tooltip.textContent === hintText || tooltip.textContent === btnHintText) {
    hideTooltip();
  }
}


// Copy the email to clipboard when clicked

async function copyOnClick(event) {
  if (!enableCopyOnClick) return;

  const item = event.target.closest("li");
  if (!item) return;

  clearTimeout(hoverTimeout);

  const text = item.textContent.trim();

  try {
    await navigator.clipboard.writeText(text);
    console.log("Copied:", text);
    showTooltip(event.clientX, event.clientY, "Copied!", 1200);
  } catch (err) {
    console.error("Copy failed:", err);
    showTooltip(event.clientX, event.clientY, "Copy failed", 1200);

  }
}
list.addEventListener("click", copyOnClick);


// show hint on hover
function showHintOnHover(event) {
  cancelHint();
  if (!enableCopyOnClick) return;
  if (!event.target.closest("li")) return;

  const x = event.clientX;
  const y = event.clientY;
  hoverTimeout = setTimeout(() => showTooltip(x, y, hintText), 500);
}
list.addEventListener("mousemove", showHintOnHover);
list.addEventListener("mouseleave", cancelHint);


// disable click-to-copy JS
// button
const disableClickCopyBtn = document.getElementById('disable_copy');

if (disableClickCopyBtn && enableCopyOnClick) { 
  // show the X only when JS is enabled
  disableClickCopyBtn.removeAttribute('hidden'); 

  // hint when cursor is on top of the X button
  function showBtnHint(event) {
    cancelHint();
    const x = event.clientX;
    const y = event.clientY;
    hoverTimeout = setTimeout(
      () => showTooltip(x, y, "Click to disable click-on-copy"),
      500
    );
  }
  disableClickCopyBtn.addEventListener("mousemove", showBtnHint);
  disableClickCopyBtn.addEventListener("mouseleave", cancelHint);

  // fire up the disable on click event
  disableClickCopyBtn.addEventListener("click", (event) => {
    enableCopyOnClick = false;

    // flip the "copy-disabled" flag (applied on CSS)
    list.classList.add("copy-disabled");

    // 
    let x = event.clientX;
    let y = event.clientY;
    if (event.detail === 0) {   // pressed with keyboard, no mouse position
      const rect = disableClickCopyBtn.getBoundingClientRect();
      x = rect.left;
      y = rect.bottom;
    }

    // hide the X
    disableClickCopyBtn.setAttribute('hidden', "");

    list.removeEventListener("click", copyOnClick);
    list.removeEventListener("mousemove", showHintOnHover);
    list.removeEventListener("mouseleave", cancelHint);
    clearTimeout(hoverTimeout);
    showTooltip(x, y, "Disabled click-on-copy. Refresh the page to reload it.", 1200);
  });
}