# Web Development Project: Personal Portfolio

CSCE A495 Web Development

Fall 2026

Instructor: Jordan Jenckes

Student Name: Ranjho Torres

Course: BS Computer Science


Site files now stored in their own folder (my_site)

New Project Structure:
```
root/
|- my_site/
    |- index.html
    |- ...
    |- styles/
        |- ...
    |- base/
        |- ...
    |- js/
        |- ...
|- server/
    |- my_server.py
    |- messages.txt <- where the form submissions are stored (gitignored, auto generates on first entry)
```

### index.html
- Contains Student "About Me"
### skills.html
- Contains current skills and topics of interest in Computer Science field
### personal.html
- Contains Job Experience and Hobbies sections
### contact.html
- Contains a message box for visitors (currently only works on local host server)
- Contains student email addresses

## Run the server locally
1. From root folder, `cd server -> python my_server.py` or `python server/my_server.py`
2. Site is hosted on `localhost:8000`, access from browser
3. for `contacts.html` message form, with `action='/message'`, the POST data will be stored in `messages.txt` in `server` folder.

## Javascript Components

#### All pages
- Pinned nav bar when scrolled down, with a 'X' button on the right. Clicking it disables the behaviour until page refresh.

#### `index.html`
- 'rat' picture change on click toggle
- in-line triangle symbol toggle for showing/hiding nested lists
- without JS, above behaviours and buttons are hidden


#### `skills.html`
- clicking a programming language row highlights it, and highlights the related text in the lists below the table. 
    - disabled without JS

#### `personal.html`
- filter toggles
    - clicking a specific category rebuilds the main (from All) card content as its separate card container
    - without JS, these toggles are hidden


#### `contacts.html`

- "Leave a message" form fieldset
    - Post submit
    - Implemented python server that takes in form input
- My Emails
    - with JS, bolds the emails, clicking copies to clipboard
    - hover behaviour disabled with no JS, as it is part of the feature


## AI-use disclosure
- LLM (Google Gemini) used to generate comprehensive guide on html elements and syntax
- aside from the plain boilerplate, code is manually typewritten and adjusted
