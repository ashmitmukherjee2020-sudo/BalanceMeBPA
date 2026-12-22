# BalanceMe

Open index.html in your browser. The site uses plain HTML, CSS, JavaScript and local SVG artwork.

## Updating GitHub Pages

Extract the ZIP. From the main branch of BalanceMeBPA, choose Add file → Upload files. Drag in everything inside the extracted folder, including assets as a folder. Check that index.html appears directly at the top level. Commit the upload. The older nested BalanceMe folder is separate from the main homepage.

## Editing the page

- Open content.js to edit text. Intro, reflection and About still contain placeholders. Keep the intro short so it fits above the phone.
- Edit risks and benefits to change the cards. Each card has a title, a short statement, details for the expandable section, an image path and references. Keep the quotation marks and commas.
- Each source key matches an entry under references. The links inside the cards jump to Works Cited. Each entry links to the original publication.
- To change the first animation, add a portrait image to assets and update image and imageDescription in content.js. Keep important details near the center as the phone zooms in.
- The second animation uses hills.svg and stars.svg with a CSS moon and sun. Both animations follow scroll position. Reduced motion shows static scenes.
- The markup lives in index.html, styling in style.css and interactive behavior in motion.js.

## Image credits

All illustrations were drawn specifically for BalanceMe. No third-party imagery or Canva assets were used.

- assets/mark.svg, hills.svg and night.svg provide the logo, landscape and phone wallpaper.
- assets/stars.svg provides the night sky pattern.
- assets/sleep.svg, movement.svg and focus.svg show a moon with a cloud, a sneaker and a notification bell.
- assets/connection.svg, creativity.svg and learning.svg show chat bubbles, a paint palette and a book.
- The phone frame, moon and sunrise use CSS. The arrow is inline SVG in index.html.

To remake a card in Canva, start with a 320 × 216 canvas or any equivalent ratio, add a pastel background, a central outlined icon and three small four-point stars. Export the design, put it in assets and edit the card’s image path in content.js. Credit replacement artwork according to its license.
