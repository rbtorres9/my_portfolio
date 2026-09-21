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