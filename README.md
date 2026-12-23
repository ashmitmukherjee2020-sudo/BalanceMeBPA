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

## Shared forum

Upload forum.html and forum.js with the other files and assets at the repo root. On your GitHub Pages project the forum uses the repository named in the URL. Local previews use BalanceMeBPA. For a different owner or custom domain edit the first lines of forum.js. The repository must be public with Issues enabled under Settings → General → Features.

New topic opens GitHub with a title like [BalanceMe: Focus] How do you study? Keep that prefix and submit on GitHub. Return to the forum and press Refresh. Open a thread to read comments and follow its reply link to comment on GitHub. Public posts and replies appear without prior approval. Keep identifying information private. Review activity in Issues, hide inappropriate comments, close threads to remove them from the feed and lock conversations to restrict replies. Closing does not erase a public post.

The forum loads up to 100 open items per page and the first 100 replies per thread. Search covers loaded titles and post bodies. If GitHub limits requests, use View on GitHub. Edit the topics object in forum.js to change prompts. The header links live in both HTML files.
