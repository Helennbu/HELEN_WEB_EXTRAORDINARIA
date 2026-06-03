$(function () {
    const $modelViewer = $('#zapatilla');
    const $status = $('#modelStatus');

    $modelViewer.on('load', function () {
        $('body').addClass('model-loaded');
        $status.attr('hidden', true);
    });

    $modelViewer.on('error', function () {
        $status.attr('hidden', false);
    });

    const corners = {
        'top-right': 'VER TODO',
        'bottom-left': 'MIND BLOG',
        'bottom-right': 'SEE THIS PRODUCT'
    };

    $('[data-corner]').each(function () {
        const key = String($(this).data('corner'));
        if (corners[key]) {
            $(this).text(corners[key]);
        }
    });
});
