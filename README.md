# Pebblefox Outfitters (practice store)

A pretend online store that sells exactly one made-up product: **The Wanderloaf 22L Daypack** ($78).
It is a learning project. Nothing is real and no payments are taken.

## What it is

Plain HTML, CSS and JavaScript. There is no server, database or build step: the browser opens the
`.html` files directly.

| File | What it does |
| --- | --- |
| `index.html` | Home page |
| `single-product-details.html` | The backpack page (pick a colour, add to cart) |
| `checkout.html` | Pretend checkout |
| `contact.html` | Contact page |
| `js/cart.js` | The cart. Saves items in your browser's `localStorage`. Product name, price and colours live at the top. |
| `css/pebblefox.css` | Our style tweaks on top of the template |
| `img/product-img/*.svg` | Placeholder backpack drawings |

## Run it

Double-click `index.html`, or from this folder run:

```
python3 -m http.server 8000
```

and open http://localhost:8000.

## Credits

Built on the free [Essence template by Colorlib](https://colorlib.com), licensed under
[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The footer credit link must stay.
