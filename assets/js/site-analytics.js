(function () {
    'use strict';

    function track(eventName, parameters) {
        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, parameters || {});
        }
    }

    document.addEventListener('click', function (event) {
        var link = event.target.closest('a');

        if (!link) {
            return;
        }

        if (link.href.indexOf('tel:') === 0) {
            var phoneLocation = link.closest('header, footer, section');
            track('phone_click', { location: phoneLocation ? phoneLocation.className : 'site' });
        } else if (link.href.indexOf('wa.me') !== -1) {
            var whatsappLocation = link.closest('header, footer, section');
            track('whatsapp_click', { location: whatsappLocation ? whatsappLocation.className : 'site' });
        } else if (link.href.indexOf('contact.html') !== -1) {
            var quoteLocation = link.closest('header, footer, section');
            track('quote_cta_click', { location: quoteLocation ? quoteLocation.className : 'site' });
        }
    });

    var form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', function () {
            var material = form.elements.material ? form.elements.material.value : 'unspecified';
            track('quote_form_submit', { material: material });
        });
    }
})();
