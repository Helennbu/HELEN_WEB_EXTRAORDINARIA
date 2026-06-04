$(function () {
    const $mainImage = $('#pdpMainImage');

    function setMainImage(src) {
        $mainImage.attr('src', src);
    }

    $('.pdp-thumb').each(function () {
        const $thumb = $(this);
        const src = String($thumb.data('src'));

        const img = new Image();
        img.onload = function () {};
        img.onerror = function () {
            if (src.endsWith('/5.jpeg') || src.endsWith('\\5.jpeg') || src.endsWith('5.jpeg')) {
                const fallback = './media/imagenes/6.jpeg';
                $thumb.attr('data-src', fallback).data('src', fallback);
                $thumb.find('img').attr('src', fallback);
            }
        };
        img.src = src;
    });

    $('.pdp-thumb').on('click', function () {
        const $thumb = $(this);
        const src = String($thumb.data('src'));
        setMainImage(src);
        $('.pdp-thumb').removeClass('is-active');
        $thumb.addClass('is-active');
    });

    $('.pdp-color').on('click', function () {
        $('.pdp-color').removeClass('is-selected');
        $(this).addClass('is-selected');
    });

    $('.pdp-size').on('click', function () {
        $('.pdp-size').removeClass('is-selected');
        $(this).addClass('is-selected');
    });

    const $toggle = $('#sizeGuideToggle');
    const $panel = $('#sizeGuidePanel');

    function setGuideOpen(open) {
        $toggle.attr('aria-expanded', String(open));
        if (open) {
            $panel.removeAttr('hidden').hide().stop(true, true).slideDown(160);
        } else {
            $panel.stop(true, true).slideUp(160, function () {
                $panel.attr('hidden', true);
            });
        }
    }

    $toggle.on('click', function () {
        const isOpen = $toggle.attr('aria-expanded') === 'true';
        setGuideOpen(!isOpen);
    });
});
