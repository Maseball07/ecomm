/*
 * Pebblefox Outfitters - tiny pretend shopping cart.
 *
 * Everything here runs in the visitor's browser. The cart is saved in
 * localStorage (a small storage box every browser has), so it survives
 * page reloads. There is no server and no real payment anywhere.
 */
(function ($) {
    'use strict';

    // The one and only product we sell. Change the price or colours here.
    var PRODUCT = {
        name: 'The Wanderloaf 22L Daypack',
        brand: 'Pebblefox',
        price: 78.00,
        colors: {
            moss:     { label: 'Moss Green',    img: 'img/product-img/wanderloaf-moss.svg' },
            sunset:   { label: 'Sunset Orange', img: 'img/product-img/wanderloaf-sunset.svg' },
            midnight: { label: 'Midnight Blue', img: 'img/product-img/wanderloaf-midnight.svg' }
        }
    };
    var STORAGE_KEY = 'pebblefox-cart';

    function loadCart() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
        catch (e) { return {}; }
    }
    function saveCart(cart) { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }
    function money(n) { return '$' + n.toFixed(2); }

    function totals(cart) {
        var count = 0;
        Object.keys(cart).forEach(function (c) { count += cart[c]; });
        var subtotal = count * PRODUCT.price;
        var shipping = (count === 0 || subtotal >= 100) ? 0 : 7;
        return { count: count, subtotal: subtotal, shipping: shipping, total: subtotal + shipping };
    }

    // Redraw the slide-out cart, the little number on the bag icon,
    // and (on the checkout page) the order summary.
    function render() {
        var cart = loadCart();
        var t = totals(cart);
        $('.cart-count').text(t.count);

        var $list = $('.cart-list').empty();
        if (t.count === 0) {
            $list.append('<p class="text-white p-4">Your cart is empty. The Wanderloaf is lonely.</p>');
        }
        Object.keys(cart).forEach(function (c) {
            var color = PRODUCT.colors[c];
            if (!color) { return; }
            $list.append(
                '<div class="single-cart-item"><a href="single-product-details.html" class="product-image">' +
                '<img src="' + color.img + '" class="cart-thumb" alt="' + color.label + ' backpack">' +
                '<div class="cart-item-desc">' +
                '<span class="product-remove" data-color="' + c + '"><i class="fa fa-close" aria-hidden="true"></i></span>' +
                '<span class="badge">' + PRODUCT.brand + '</span>' +
                '<h6>' + PRODUCT.name + '</h6>' +
                '<p class="color">Color: ' + color.label + '</p>' +
                '<p class="size">Qty: ' + cart[c] + '</p>' +
                '<p class="price">' + money(PRODUCT.price * cart[c]) + '</p>' +
                '</div></a></div>'
            );
        });
        $('.js-subtotal').text(money(t.subtotal));
        $('.js-shipping').text(t.shipping === 0 ? 'Free' : money(t.shipping));
        $('.js-total').text(money(t.total));

        // Checkout page order lines
        var $lines = $('#orderLines').empty();
        Object.keys(cart).forEach(function (c) {
            if (!PRODUCT.colors[c]) { return; }
            $lines.append('<li><span>Wanderloaf (' + PRODUCT.colors[c].label + ') x ' + cart[c] + '</span> <span>' +
                money(PRODUCT.price * cart[c]) + '</span></li>');
        });
        if (t.count === 0) { $lines.append('<li><span>Nothing here yet</span> <span>$0.00</span></li>'); }
    }

    $(function () {
        render();

        // Remove one colour from the cart
        $(document).on('click', '.product-remove', function (e) {
            e.preventDefault();
            var cart = loadCart();
            delete cart[$(this).data('color')];
            saveCart(cart);
            render();
        });

        // Product page: swap the picture when the colour changes
        $('#productColor').on('change', function () {
            $('#productImage').attr('src', PRODUCT.colors[this.value].img);
        });

        // Product page: add to cart, then slide the cart open
        $('#addToCartForm').on('submit', function (e) {
            e.preventDefault();
            var color = $('#productColor').val();
            var qty = parseInt($('#productQty').val(), 10) || 1;
            var cart = loadCart();
            cart[color] = (cart[color] || 0) + qty;
            saveCart(cart);
            render();
            $('.cart-bg-overlay').addClass('cart-bg-overlay-on');
            $('.right-side-cart-area').addClass('cart-on');
        });

        // Checkout page: pretend to place the order
        $('#placeOrder').on('click', function (e) {
            e.preventDefault();
            if (totals(loadCart()).count === 0) {
                $('#orderMessage').text('Your cart is empty, so there is nothing to order yet.').show();
                return;
            }
            var form = document.getElementById('checkoutForm');
            if (!form.reportValidity()) { return; }
            var name = $('#first_name').val();
            saveCart({});
            render();
            $('#orderMessage').text('Thanks, ' + name + '! Your pretend order is placed. ' +
                'No money was charged, because this is a practice store.').show();
        });
    });
})(jQuery);
