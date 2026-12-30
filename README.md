# Good Home Finds

A lightweight static starter site for a home and kitchen affiliate guide serving India, the United Kingdom, and the United States. It uses plain HTML, CSS, and JavaScript and has no build step or paid dependency.

## Run locally

Open `index.html` in a browser. The category filters and search are client-side.

## Before publishing recommendations

The cards contain starter product candidates and general buying guidance; candidates are not tested endorsements and their current local availability has not been verified. Before publishing, verify the exact product, specifications, retailer page, and market availability; add accurate pros/cons, then put approved retailer URLs in that item's `links.IN`, `links.UK`, or `links.US` field in `app.js`. Do not invent prices, testing, ratings, or personal-use claims. Clearly disclose affiliate links where readers will see the disclosure before clicking or buying.

Affiliate program acceptance and permitted site-hosting options vary by retailer and country. Confirm the program allows the hosting method you choose and that products are available to readers in the selected market. Free static hosting can avoid a monthly hosting bill, but a custom domain, if desired, generally costs money; hosting and affiliate revenue are not guaranteed.

## Customize

- Change the brand name, copy, and disclosure in `index.html`.
- Edit the guide topics and each market's affiliate URL in the `finds` array in `app.js`.
- The hero slideshow is manually controlled and its captions are in the `slides` array in `app.js`.
- The video section creates a short original animated WebM in the browser when a visitor clicks the button; they can play or download it. It requires a browser with Canvas capture and MediaRecorder support.
- Adjust visual styles and responsive layouts in `styles.css`.
