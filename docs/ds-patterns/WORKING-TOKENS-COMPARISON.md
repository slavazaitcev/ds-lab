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

## Использования удалённых токенов

- `src/components/TabGroup/Tab.css`: `color.icon.brand.bold.default` (иконка активной вкладки), `color.border.brand.bold` (индикатор выбранной вкладки и его состояние focus). Выбор новых токенов требует сверки с актуальной Figma; автоматическая замена по похожему имени меняет смысл.

## Последовательность миграции

1. Сверить актуальный TabGroup в Figma и зафиксировать соответствия для двух удалённых токенов.
2. Заменить четыре JSON в `tokens/` экспортами и пересобрать CSS/TS командой `npm run tokens`.
3. Переназначить ссылки в `Tab.css`, просмотреть компоненты в light/dark, выполнить `npm run typecheck` и `npm run build-storybook`.
4. Проверить изменившиеся цвета: одни и те же имена могут теперь указывать на другие значения или примитивы.

Экспорты в `docs/ds-patterns/tokens/exports/` сохранены без изменений. `tokens/` пока остаётся рабочей версией.
