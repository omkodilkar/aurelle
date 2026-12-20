# Aurelle

[View the live site](https://omkodilkar.github.io/aurelle/)

A responsive fine-jewellery storefront concept built with HTML, CSS and JavaScript.

## Run locally

From the project directory, start a static server.

```sh
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). No build step is required.

## Pages

- `index.html` — the gold collection, atelier, lookbook and fitting form
- `collection.html` — category filters, live search and an empty state
- `product.html?piece=signet-ruby-ring` — product details and bag selection
- `styles.css` — shared typography, layout, responsive styles and motion
- `catalog.js` — product detail data
- `app.js` — navigation, filters, bag, form feedback and scroll reveals

## Design and delivery plan

1. Establish the colour, type and spacing system.
2. Build the homepage, atelier and lookbook.
3. Add collection and product views.
4. Connect search, filters and the bag.
5. Refine the editorial hero and match photography to pieces.
6. Adapt the layout for phones and simplify the category controls.
7. Add reduced-motion support and keyboard focus handling.
8. Check the main paths and publish each change separately.

The interface uses solid surfaces, subtle borders, one sans-serif family and restrained opacity fades. Hover transitions are limited to colour, borders and shadows.

## Preview limitations

This is a design concept. The bag is stored in the browser when local storage is available. The fitting form validates locally and does not send requests. No payment or checkout service is connected. Product descriptions and prices are illustrative.

Inter is loaded from Google Fonts and photographs are served by Pexels. Internet access is needed for those assets.

## Photography

Photography from Pexels. Featured images include the [pendant study](https://www.pexels.com/photo/12145316/), [red gemstone ring](https://www.pexels.com/photo/15351791/), [stud earrings](https://www.pexels.com/photo/35961143/), [gold ring](https://www.pexels.com/photo/17069421/), [pearl pendant](https://www.pexels.com/photo/38909336/), [gold bracelet](https://www.pexels.com/photo/12194339/), [link bracelet](https://www.pexels.com/photo/35270147/), [chain](https://www.pexels.com/photo/14111394/) and [pearl earrings](https://www.pexels.com/photo/23495777/).

Additional atelier and lookbook photographs are [33299100](https://www.pexels.com/photo/33299100/), [30720989](https://www.pexels.com/photo/30720989/), [9405809](https://www.pexels.com/photo/9405809/), [15491661](https://www.pexels.com/photo/15491661/), [32610505](https://www.pexels.com/photo/32610505/), [8182311](https://www.pexels.com/photo/8182311/) and [29502436](https://www.pexels.com/photo/29502436/).
