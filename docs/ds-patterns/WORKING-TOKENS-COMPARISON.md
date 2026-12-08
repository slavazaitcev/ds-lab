# Сверка рабочего набора и экспортов ds-patterns

Источник: `tokens/` в репозитории и `docs/ds-patterns/tokens/exports/` (снимок Figma, 2026-11-18). Сравнение по именам; значения включают изменения ссылок и цветов.

| Коллекция | Сейчас | Экспорт | Добавлено | Удалено | Изменено значение |
|---|---:|---:|---:|---:|---:|
| Примитивы | 313 | 364 | 51 | 0 | 127 |
| Light | 177 | 183 | 10 | 4 | 86 |
| Dark | 177 | 183 | 10 | 4 | 122 |
| Numbers | 1 | 1 | 0 | 0 | 0 |

## Light: новые имена

- `color.bg.constant-black`
- `color.gradient.bold`
- `color.gradient.soft`
- `color.overlay.bold`
- `color.text.brand.constant.default`
- `color.text.code.default`
- `color.text.constant-black`
- `color.text.danger.constant.default`
- `color.text.success.constant.default`
- `color.text.warning.constant.default`

## Light: удалённые имена

- `color.border.brand.bold`
- `color.icon.brand.bold.active`
- `color.icon.brand.bold.default`
- `color.icon.brand.bold.hover`

## Dark: новые имена

- `color.bg.constant-black`
- `color.gradient.bold`
- `color.gradient.soft`
- `color.overlay.bold`
- `color.text.brand.constant.default`
- `color.text.code.default`
- `color.text.constant-black`
- `color.text.danger.constant.default`
- `color.text.success.constant.default`
- `color.text.warning.constant.default`

## Dark: удалённые имена

- `color.border.brand.bold`
- `color.icon.brand.bold.active`
- `color.icon.brand.bold.default`
- `color.icon.brand.bold.hover`

## Итог миграции (2026-12-08)

- Четыре JSON скопированы в `tokens/` из `tokens/exports/`; `npm run tokens` пересобрал CSS и TS.
- В `Tab` иконка и индикатор `selected` теперь используют `color.text.brand.default` по проверенному узлу Figma. Фон счётчика тоже использует этот токен, цифра — `color.text.inverse`.
- Скрытая обводка `disabled` с прежним `color.border.brand.bold` удалена автором в Figma; в код не переносится.
- `npm run typecheck` и `npm run build-storybook` прошли. Цвета других компонентов могли измениться при сохранении прежних имён токенов; визуальное ревью требуется по мере их обновления.
