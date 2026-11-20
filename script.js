
/* =========================================
   GOLDEN NEEDLE — WEBSITE INTERACTIONS
   Winter 2026
========================================= */

(function () {
    'use strict';

    var items = document.querySelectorAll('.reveal');

    // Respect accessibility preferences
    var reduceMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Show all content if animation is unnecessary
    if (reduceMotion || !('IntersectionObserver' in window)) {
        items.forEach(function (el) {
            el.classList.add('in');
        });
        return;
    }

    // Scroll reveal observer
    if (items.length) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;

                var el = entry.target;

                var siblings = Array.prototype.filter.call(
                    el.parentNode.children,
                    function (child) {
                        return child.classList.contains('reveal');
                    }
                );

                el.style.transitionDelay =
                    (siblings.indexOf(el) % 4) * 90 + 'ms';

                el.classList.add('in');

                io.unobserve(el);
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        items.forEach(function (el) {
            io.observe(el);
        });
    }

})();
