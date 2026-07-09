#target illustrator

(function () {
    var sourceWorkspace = "smart";
    var targetWorkspace = "smart4";
    var startupDelayMs = 1500;

    function showManualDeleteMessage() {
        alert(
            'Workspace "' + targetWorkspace + '" \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.\n\n' +
            'Adobe Illustrator \u043d\u0435 \u0441\u043c\u043e\u0433 \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438 \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0438\u0441\u0430\u0442\u044c \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044e\u0449\u0438\u0439 workspace.\n\n' +
            '\u0423\u0434\u0430\u043b\u0438\u0442\u0435 workspace "' + targetWorkspace + '" \u0432\u0440\u0443\u0447\u043d\u0443\u044e \u0447\u0435\u0440\u0435\u0437:\n' +
            'Window \u2192 Workspace \u2192 Manage Workspaces...\n\n' +
            '\u041f\u043e\u0441\u043b\u0435 \u0443\u0434\u0430\u043b\u0435\u043d\u0438\u044f \u0441\u043d\u043e\u0432\u0430 \u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u043a\u0440\u0438\u043f\u0442.'
        );
    }

    function saveTargetWorkspace() {
        try {
            return app.saveWorkspace(targetWorkspace);
        } catch (error) {
            return false;
        }
    }

    function deleteTargetWorkspace() {
        if (typeof app.deleteWorkspace !== "function") {
            return false;
        }

        try {
            return app.deleteWorkspace(targetWorkspace);
        } catch (error) {
            return false;
        }
    }

    try {
        $.sleep(startupDelayMs);

        if (!confirm(
            '\u0417\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435 workspace?\n\n' +
            'OK - \u043e\u0431\u043d\u043e\u0432\u0438\u0442\u044c workspace "' + targetWorkspace + '" \u043d\u0430 \u043e\u0441\u043d\u043e\u0432\u0435 "' + sourceWorkspace + '".\n' +
            'Cancel - \u043e\u0442\u043c\u0435\u043d\u0438\u0442\u044c \u0437\u0430\u043f\u0443\u0441\u043a \u0441\u043a\u0440\u0438\u043f\u0442\u0430.'
        )) {
            return;
        }

        var switched = app.switchWorkspace(sourceWorkspace);

        if (!switched) {
            alert(
                '\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0438\u0442\u044c\u0441\u044f \u043d\u0430 workspace "' + sourceWorkspace + '".\n\n' +
                '\u041f\u0440\u043e\u0432\u0435\u0440\u044c\u0442\u0435, \u0447\u0442\u043e workspace "' + sourceWorkspace + '" \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442, ' +
                '\u0438 \u0437\u0430\u0442\u0435\u043c \u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u043a\u0440\u0438\u043f\u0442 \u0441\u043d\u043e\u0432\u0430.'
            );
            return;
        }

        $.sleep(700);

        var saved = saveTargetWorkspace();

        if (!saved) {
            var deleted = deleteTargetWorkspace();

            if (deleted) {
                $.sleep(300);
                app.switchWorkspace(sourceWorkspace);
                $.sleep(700);
                saved = saveTargetWorkspace();
            }

            if (!saved) {
                showManualDeleteMessage();
                return;
            }
        }

        alert('Workspace "' + targetWorkspace + '" \u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d \u043d\u0430 \u043e\u0441\u043d\u043e\u0432\u0435 "' + sourceWorkspace + '".');
    } catch (error) {
        alert(
            '\u041f\u0440\u043e\u0438\u0437\u043e\u0448\u043b\u0430 \u043e\u0448\u0438\u0431\u043a\u0430 \u043f\u0440\u0438 \u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0438 workspace.\n\n' +
            '\u0421\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435 \u043e\u0448\u0438\u0431\u043a\u0438:\n' + error
        );
    }
}());
