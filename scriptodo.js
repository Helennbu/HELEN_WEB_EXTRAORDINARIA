$(function () {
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

        if (typeof model.getMaterialByName !== 'function') return;
        const soleMaterial = model.getMaterialByName('Mat.2');
        if (!soleMaterial) return;

        if (typeof soleMaterial.setAlphaMode === 'function') {
            soleMaterial.setAlphaMode('BLEND');
        }
        if (soleMaterial.pbrMetallicRoughness && typeof soleMaterial.pbrMetallicRoughness.setBaseColorFactor === 'function') {
            soleMaterial.pbrMetallicRoughness.setBaseColorFactor([0, 0, 0, 0]);
        }
    }

    $(document).on('click', '.todo-card', function (event) {
        const href = $(this).attr('href');
        if (!href) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        window.location.href = href;
    });

    $('model-viewer').each(function () {
        $(this).on('load', () => {
            removeSolePlane(this);
        });
    });
});
