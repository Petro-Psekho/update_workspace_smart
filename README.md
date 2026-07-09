# update_workspace_smart

Скрипт для Adobe Illustrator CC.

## Что делает

`update_workspace_smart4.jsx` переключает Illustrator на workspace `smart` и сохраняет текущую раскладку как `smart4`.

Перед выполнением скрипт ждет 1,5 секунды и показывает окно подтверждения. Нажмите `OK`, чтобы продолжить, или `Cancel`, чтобы отменить запуск.

Если `smart4` уже существует, скрипт пробует удалить его автоматически и сохранить заново.

Если Illustrator не может перезаписать `smart4`, скрипт покажет понятное сообщение: нужно удалить `smart4` вручную через:

`Window -> Workspace -> Manage Workspaces...`

## Как запустить

1. Убедитесь, что workspace `smart` уже создан в Illustrator.
2. Откройте Illustrator.
3. Запустите скрипт через:

`File -> Scripts -> Other Script...`

4. Выберите файл `update_workspace_smart4.jsx`.

При успешном выполнении появится сообщение:

`Workspace "smart4" обновлен на основе "smart".`
