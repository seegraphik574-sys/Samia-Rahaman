# Samia Rahaman — Portfolio

## Run
Install Node.js 20 or newer, open this folder in a terminal, then:

    npm install
    npm run dev

Open the address shown (usually http://localhost:5173).

## Portrait
Your photo is at `public/assets/portrait.jpg`. The background is replaced with soft mint and the image is cropped to 4:5. Your face and hijab are not edited.

## Add your projects
Put images in `public/assets/`, then edit `title`, `category` and `image` in `src/data.js`.
Remove the "placeholder concepts" sentence in `src/App.jsx` once your real work is in.

## Contact form
By default, Send Message opens the visitor's email app with the message filled in.
To send from the website itself, create a form at formspree.io, then create a file named `.env`:

    VITE_FORM_ENDPOINT=https://formspree.io/f/YOUR_ID

Restart `npm run dev`. Send a test message to confirm it arrives.

## Publish
Run `npm run build` and upload the `dist` folder to Netlify or Vercel.
