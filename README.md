# Password Generator

Creates two random passwords at a time, with the length and characters you choose.
live DEMO: https://effulgent-narwhal-8971e3.netlify.app

![Password generator with a length input, three checkboxes and two passwords](images/screenshot.png)

## Features

- Choose a length from 8 to 64 characters, with an error message for anything else
- Include uppercase letters, numbers and symbols with checkboxes
- Click a password to copy it
- Responsive layout for phones and desktop

## Built with

- **HTML:** labels, `fieldset` and `legend` for accessible controls
- **CSS:** Grid, `max-width` and a media query
- **JavaScript:** no libraries

## How it works

- `getAllowedChars()` builds the list of characters from the ticked boxes. Lowercase is always included.
- `generatePassword(length, chars)` picks random characters from that list.
- `getRandomIndex(max)` uses `crypto.getRandomValues()`, because `Math.random()` can be predicted and is not safe for passwords.

## Run it

Clone the repo and open `index.html` in your browser. There is nothing to install.

```bash
git clone https://github.com/mihadbrahim/Password-Generator.git
```

## What I learned

- Checking user input in JavaScript, because `min` and `max` do not stop typing
- Passing values between functions instead of using one fixed global list
- Waiting for the clipboard with `async` and `await`
