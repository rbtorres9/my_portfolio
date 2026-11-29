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
            method: 'POST', body: new URLSearchParams(new FormData(form))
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


// Copy the email to clipboard when clicked
const list = document.getElementById("my-emails")
list.addEventListener("click", async (event) => {
  const item = event.target.closest("li");
  if (!item) return;

  const text = item.textContent.trim();

  try {
    await navigator.clipboard.writeText(text);
    console.log("Copied:", text);
  } catch (err) {
    console.error("Copy failed:", err);
  }
});


// Tooltip when the emails are clicked and copied to clipboard
const tooltip = document.createElement("div");
tooltip.className = "copy-tooltip";
tooltip.textContent = "Copied!";
document.body.appendChild(tooltip);

let hideTimeout;

function showCursorTooltip(x, y) {
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
  tooltip.classList.add("show");

  clearTimeout(hideTimeout);
  hideTimeout = setTimeout(() => {
    tooltip.classList.remove("show");
  }, 1200);
}

list.addEventListener("click", async (event) => {
  const item = event.target.closest("li");
  if (!item) return;

  const text = item.textContent.trim();

  try {
    await navigator.clipboard.writeText(text);
    showCursorTooltip(event.clientX, event.clientY);
  } catch (err) {
    console.error("Copy failed:", err);
  }
});