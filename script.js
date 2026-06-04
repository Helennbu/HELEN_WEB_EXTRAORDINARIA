$(function () {
    const $modelViewer = $('#zapatilla');
    const $status = $('#modelStatus');

    function removeSolePlane(modelViewerEl) {
        const model = modelViewerEl && modelViewerEl.model;
        if (!model) return;

        if (typeof model.getNodeByName === 'function') {
            const soleNode = model.getNodeByName('Extrusión-Mat.2');
            if (soleNode) {
                soleNode.visible = false;
                return;
            }
        }

        if (typeof model.getMaterialByName === 'function') {
            const soleMaterial = model.getMaterialByName('Mat.2');
            if (!soleMaterial) return;

            if (typeof soleMaterial.setAlphaMode === 'function') {
                soleMaterial.setAlphaMode('BLEND');
            }
            if (soleMaterial.pbrMetallicRoughness && typeof soleMaterial.pbrMetallicRoughness.setBaseColorFactor === 'function') {
                soleMaterial.pbrMetallicRoughness.setBaseColorFactor([0, 0, 0, 0]);
            }
        }
    }

    $modelViewer.on('load', function () {
        $('body').addClass('model-loaded');
        $status.attr('hidden', true);
        removeSolePlane(this);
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
