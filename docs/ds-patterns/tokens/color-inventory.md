---
name: color-inventory
description: Перечень семантических цветовых токенов Tiny DS (light/dark) с описаниями из Figma дословно. Смотреть при выборе конкретного токена.
status: draft
source: экспорты tokens/exports/light.tokens.json и tokens/exports/dark.tokens.json от 2026-11-18 (Figma, коллекция semantic); описания не редактировались
version: 0.1.1
updated: 2026-11-19
owner: Зайцев Вячеслав Григорьевич
owner_role: ведущий дизайнер
---

# Перечень цветовых токенов

Колонки: имя токена, на какой примитив ссылается в светлой теме, в тёмной теме, описание из Figma дословно. Имена примитивов записаны через точку (`color.gray.60`). Значения hex не дублируются: значения экспортов лежат в `tokens/exports/`.

Как выбирать токен: сначала `color.md` (принципы), затем описание токена здесь и пример в паспорте компонента. Прямых ссылок на примитивы из компонентов нет.

Всего токенов: 183.


## bg (89)

| токен | light | dark | описание |
|---|---|---|---|
| `color.bg.transparent` | `color.opacity-0` | `color.opacity-0` | Прозрачный фон для любого элемента |
| `color.bg.constant-white` | `color.white-100` | `color.white-100` | Всегда белый фон, не меняется при смене темы |
| `color.bg.constant-black` | `color.gray.150` | `color.gray.150` | Всегда тёмный фон, не меняется при смене темы |
| `color.bg.surface.canvas` | `color.gray.20` | `color.gray-dark.10` | Основной фон интерфейса |
| `color.bg.surface.overlay` | `color.white-100` | `color.gray-dark.30` | Фон поверхностей, расположенных поверх интерфейса. Например, popover, дропдаун, тултип |
| `color.bg.surface.sunken` | `color.gray.20` | `color.gray-dark.10` | Вспомогательный фон для группировки содержимого. Чаще используется внутри container |
| `color.bg.surface.container.default` | `color.white-100` | `color.gray-dark.20` | Основной фон контейнеров, которые группируют содержимое. Например, card, фон таблиц, контейнеры с кнопками и пр. содержимое |
| `color.bg.surface.container.hover` | `color.gray-alpha.30` | `color.gray-dark-alpha.50` | Hover для bg/surface/container/default |
| `color.bg.surface.container.active` | `color.gray-alpha.40` | `color.gray-dark-alpha.60` | Active для bg/surface/container/default |
| `color.bg.input.default` | `color.gray.20` | `color.gray-dark.40` | Фон полей ввода (input, select, textarea) |
| `color.bg.input.alternative` | `color.white-100` | `color.gray-dark.20` | Альтернативный фон полей ввода (input, select, textarea) |
| `color.bg.brand.default` | `color.blue.100` | `color.blue-dark.100` | Основной акцентный фон |
| `color.bg.brand.hover` | `color.blue.110` | `color.blue-dark.90` | Hover для bg/brand/default |
| `color.bg.brand.active` | `color.blue.120` | `color.blue-dark.80` | Active для bg/brand/default |
| `color.bg.brand.softer.default` | `color.blue.20` | `color.blue-dark.30` | Приглушённый акцентный фон для интерактивных элементов |
| `color.bg.brand.softer.hover` | `color.blue.40` | `color.blue-dark.50` | Hover для bg/brand/softer/default |
| `color.bg.brand.softer.active` | `color.blue.50` | `color.blue-dark.60` | Active для bg/brand/softer/default |
| `color.bg.brand.soft.default` | `color.blue-alpha.30` | `color.blue-dark-alpha.30` | Мягкий акцентный фон для подсветки информации |
| `color.bg.brand.soft.hover` | `color.blue-alpha.40` | `color.blue-dark-alpha.40` | Hover для bg/brand/soft/default |
| `color.bg.brand.soft.active` | `color.blue-alpha.50` | `color.blue-dark-alpha.50` | Active для bg/brand/soft/default |
| `color.bg.brand.bold.default` | `color.blue.120` | `color.blue-dark.120` | Контрастный акцентный фон |
| `color.bg.brand.bold.hover` | `color.blue.130` | `color.blue-dark.110` | Hover для bg/brand/bold/default |
| `color.bg.brand.bold.active` | `color.blue.140` | `color.blue-dark.100` | Active для bg/brand/bold/default |
| `color.bg.neutral.default` | `color.gray-alpha.30` | `color.gray-dark-alpha.50` | Основной нейтральный фон. Подходит для интерактивных элементов и как самостоятельный фон |
| `color.bg.neutral.hover` | `color.gray-alpha.40` | `color.gray-dark-alpha.60` | Hover для bg/neutral/default |
| `color.bg.neutral.active` | `color.gray-alpha.50` | `color.gray-dark-alpha.70` | Active для bg/neutral/default |
| `color.bg.neutral.soft.default` | `color.opacity-0` | `color.opacity-0` | Изначально прозрачный фон, подсвечивается при hover и active |
| `color.bg.neutral.soft.hover` | `color.gray-alpha.30` | `color.gray-dark-alpha.50` | Hover для bg/neutral/soft/default |
| `color.bg.neutral.soft.active` | `color.gray-alpha.40` | `color.gray-dark-alpha.60` | Active для bg/neutral/soft/default |
| `color.bg.neutral.bold.default` | `color.gray-alpha.50` | `color.gray-dark-alpha.60` | Нейтральный фон контрастнее default. Для элементов поверх bg/neutral/default |
| `color.bg.neutral.bold.hover` | `color.gray-alpha.60` | `color.gray-dark-alpha.70` | Hover для bg/neutral/bold/default |
| `color.bg.neutral.bold.active` | `color.gray-alpha.70` | `color.gray-dark-alpha.80` | Active для bg/neutral/bold/default |
| `color.bg.neutral.bolder.default` | `color.gray-alpha.90` | `color.gray-dark-alpha.90` | Нейтральный фон контрастнее bold |
| `color.bg.neutral.bolder.hover` | `color.gray-alpha.100` | `color.gray-dark-alpha.100` | Hover для bg/neutral/bolder/default |
| `color.bg.neutral.bolder.active` | `color.gray-alpha.110` | `color.gray-dark-alpha.110` | Active для bg/neutral/bolder/default |
| `color.bg.neutral.boldest.default` | `color.gray.120` | `color.gray-dark.120` | Самый контрастный нейтральный фон |
| `color.bg.neutral.boldest.hover` | `color.gray.130` | `color.gray-dark.130` | Hover для bg/neutral/boldest/default |
| `color.bg.neutral.boldest.active` | `color.gray.140` | `color.gray-dark.140` | Active для bg/neutral/boldest/default |
| `color.bg.danger.default` | `color.red.30` | `color.red-dark.30` | Светлый фон состояния danger/error |
| `color.bg.danger.hover` | `color.red.40` | `color.red-dark.40` | Hover для bg/danger/default |
| `color.bg.danger.active` | `color.red.50` | `color.red-dark.50` | Active для bg/danger/default |
| `color.bg.danger.bold.default` | `color.red.100` | `color.red-dark.100` | Контрастный фон состояния danger/error |
| `color.bg.danger.bold.hover` | `color.red.110` | `color.red-dark.90` | Hover для bg/danger/bold/default |
| `color.bg.danger.bold.active` | `color.red.120` | `color.red-dark.80` | Active для bg/danger/bold/default |
| `color.bg.warning.default` | `color.yellow.30` | `color.yellow-dark.30` | Светлый фон состояния warning |
| `color.bg.warning.hover` | `color.yellow.50` | `color.yellow-dark.40` | Hover для bg/warning/default |
| `color.bg.warning.active` | `color.yellow.60` | `color.yellow-dark.50` | Active для bg/warning/default |
| `color.bg.warning.bold.default` | `color.yellow.90` | `color.yellow-dark.110` | Контрастный фон состояния warning |
| `color.bg.warning.bold.hover` | `color.yellow.100` | `color.yellow-dark.100` | Hover для bg/warning/bold/default |
| `color.bg.warning.bold.active` | `color.yellow.110` | `color.yellow-dark.90` | Active для bg/warning/bold/default |
| `color.bg.success.default` | `color.green.30` | `color.green-dark.30` | Светлый фон состояния success |
| `color.bg.success.hover` | `color.green.40` | `color.green-dark.40` | Hover для bg/success/default |
| `color.bg.success.active` | `color.green.50` | `color.green-dark.50` | Active для bg/success/default |
| `color.bg.success.bold.default` | `color.green.100` | `color.green-dark.90` | Контрастный фон состояния success |
| `color.bg.success.bold.hover` | `color.green.110` | `color.green-dark.80` | Hover для bg/success/bold/default |
| `color.bg.success.bold.active` | `color.green.120` | `color.green-dark.70` | Active для bg/success/bold/default |
| `color.bg.info.default` | `color.blue.20` | `color.blue-dark.20` | Светлый фон информационного состояния или процесса в стадии выполнения |
| `color.bg.info.hover` | `color.blue.30` | `color.blue-dark.30` | Hover для bg/info/default |
| `color.bg.info.active` | `color.blue.40` | `color.blue-dark.40` | Active для bg/info/default |
| `color.bg.accent.blue.default` | `color.blue.30` | `color.blue-dark.50` | Светло-голубой фон без смысловой нагрузки. Пара: text/accent/blue |
| `color.bg.accent.blue.hover` | `color.blue.40` | `color.blue-dark.60` | Hover для bg/accent/blue/default |
| `color.bg.accent.blue.active` | `color.blue.50` | `color.blue-dark.70` | Active для bg/accent/blue/default |
| `color.bg.accent.blue.bold.default` | `color.blue.100` | `color.blue-dark.100` | Тёмно-синий фон без смысловой нагрузки. Пара: text/constant-white |
| `color.bg.accent.blue.bold.hover` | `color.blue.110` | `color.blue-dark.90` | Hover для bg/accent/blue/bold/default |
| `color.bg.accent.blue.bold.active` | `color.blue.120` | `color.blue-dark.80` | Active для bg/accent/blue/bold/default |
| `color.bg.accent.red.default` | `color.red.30` | `color.red-dark.30` | Светло-красный фон без смысловой нагрузки. Пара: text/accent/red |
| `color.bg.accent.red.hover` | `color.red.40` | `color.red-dark.40` | Hover для bg/accent/red/default |
| `color.bg.accent.red.active` | `color.red.50` | `color.red-dark.50` | Active для bg/accent/red/default |
| `color.bg.accent.red.bold.default` | `color.red.100` | `color.red-dark.100` | Тёмно-красный фон без смысловой нагрузки. Пара: text/constant-white |
| `color.bg.accent.red.bold.hover` | `color.red.110` | `color.red-dark.90` | Hover для bg/accent/red/bold/default |
| `color.bg.accent.red.bold.active` | `color.red.120` | `color.red-dark.80` | Active для bg/accent/red/bold/default |
| `color.bg.accent.yellow.default` | `color.yellow.30` | `color.yellow-dark.30` | Светло-жёлтый фон без смысловой нагрузки. Пара: text/accent/yellow |
| `color.bg.accent.yellow.hover` | `color.yellow.50` | `color.yellow-dark.40` | Hover для bg/accent/yellow/default |
| `color.bg.accent.yellow.active` | `color.yellow.60` | `color.yellow-dark.50` | Active для bg/accent/yellow/default |
| `color.bg.accent.yellow.bold.default` | `color.yellow.90` | `color.yellow-dark.110` | Тёмно-жёлтый фон без смысловой нагрузки. Пара: text/warning/constant/default |
| `color.bg.accent.yellow.bold.hover` | `color.yellow.100` | `color.yellow-dark.100` | Hover для bg/accent/yellow/bold/default |
| `color.bg.accent.yellow.bold.active` | `color.yellow.110` | `color.yellow-dark.90` | Active для bg/accent/yellow/bold/default |
| `color.bg.accent.green.default` | `color.green.30` | `color.green-dark.30` | Светло-зелёный фон без смысловой нагрузки. Пара: text/accent/green |
| `color.bg.accent.green.hover` | `color.green.40` | `color.green-dark.40` | Hover для bg/accent/green/default |
| `color.bg.accent.green.active` | `color.green.50` | `color.green-dark.50` | Active для bg/accent/green/default |
| `color.bg.accent.green.bold.default` | `color.green.100` | `color.green-dark.90` | Тёмно-зелёный фон без смысловой нагрузки. Пара: text/constant-white |
| `color.bg.accent.green.bold.hover` | `color.green.110` | `color.green-dark.80` | Hover для bg/accent/green/bold/default |
| `color.bg.accent.green.bold.active` | `color.green.120` | `color.green-dark.70` | Active для bg/accent/green/bold/default |
| `color.bg.accent.purple.default` | `color.purple.30` | `color.purple-dark.30` | Светло-фиолетовый фон без смысловой нагрузки. Пара: text/accent/purple |
| `color.bg.accent.purple.hover` | `color.purple.50` | `color.purple-dark.40` | Hover для bg/accent/purple/default |
| `color.bg.accent.purple.active` | `color.purple.60` | `color.purple-dark.50` | Active для bg/accent/purple/default |
| `color.bg.accent.purple.bold.default` | `color.purple.100` | `color.purple-dark.90` | Тёмно-фиолетовый фон без смысловой нагрузки. Пара: text/constant-white |
| `color.bg.accent.purple.bold.hover` | `color.purple.110` | `color.purple-dark.80` | Hover для bg/accent/purple/bold/default |
| `color.bg.accent.purple.bold.active` | `color.purple.120` | `color.purple-dark.70` | Active для bg/accent/purple/bold/default |

## border (30)

| токен | light | dark | описание |
|---|---|---|---|
| `color.border.soft` | `color.gray.40` | `color.gray-dark.50` | Слабая обводка. Подходит для разделителей внутри небольших элементов |
| `color.border.default` | `color.gray.60` | `color.gray-dark.70` | Обводка элемента по умолчанию. Подходит для разделителей крупных блоков |
| `color.border.bold` | `color.gray.80` | `color.gray-dark.80` | Усиленная обводка, контрастнее default |
| `color.border.bolder` | `color.gray.90` | `color.gray-dark.90` | Самая контрастная нейтральная обводка |
| `color.border.inverse` | `color.white-100` | `color.gray-dark.150` | Обводка на контрастных заливках. В тёмной теме инвертируется |
| `color.border.constant-white` | `color.white-100` | `color.white-100` | Всегда белая обводка, не меняется при смене темы |
| `color.border.transparent` | `color.opacity-0` | `color.opacity-0` | Прозрачная обводка для элементов, у которых обводка появляется в состояниях hover и active |
| `color.border.input.default` | `color.gray.70` | `color.gray-dark.70` | Обводка полей ввода (input, select, textarea) |
| `color.border.input.alternative` | `color.gray.70` | `color.gray-dark.70` | Альтернативная обводка полей ввода (input, select, textarea) |
| `color.border.brand.softer` | `color.blue.50` | `color.blue-dark.50` | Самая слабая обводка бренда. Дополняет bg/brand/soft и bg/brand/softer |
| `color.border.brand.soft` | `color.blue.70` | `color.blue-dark.70` | Приглушённая обводка бренда |
| `color.border.brand.default` | `color.blue.100` | `color.blue-dark.100` | Самая контрастная обводка бренда |
| `color.border.danger.soft` | `color.red.70` | `color.red-dark.70` | Светлая обводка состояния danger/error |
| `color.border.danger.default` | `color.red.100` | `color.red-dark.110` | Контрастная обводка состояния danger/error |
| `color.border.warning.soft` | `color.yellow.70` | `color.yellow-dark.70` | Светлая обводка состояния warning |
| `color.border.warning.default` | `color.yellow.100` | `color.yellow-dark.90` | Контрастная обводка состояния warning |
| `color.border.success.soft` | `color.green.60` | `color.green-dark.70` | Светлая обводка состояния success |
| `color.border.success.default` | `color.green.100` | `color.green-dark.100` | Контрастная обводка состояния success |
| `color.border.info.soft` | `color.blue.70` | `color.blue-dark.70` | Светлая обводка информационного состояния |
| `color.border.info.default` | `color.blue.100` | `color.blue-dark.100` | Контрастная обводка информационного состояния |
| `color.border.accent.blue.soft` | `color.blue.50` | `color.blue-dark.70` | Слабая обводка синего акцента без смысловой нагрузки |
| `color.border.accent.blue.default` | `color.blue.100` | `color.blue-dark.100` | Контрастная обводка синего акцента без смысловой нагрузки |
| `color.border.accent.red.soft` | `color.red.80` | `color.red-dark.80` | Слабая обводка красного акцента без смысловой нагрузки |
| `color.border.accent.red.default` | `color.red.100` | `color.red-dark.110` | Контрастная обводка красного акцента без смысловой нагрузки |
| `color.border.accent.yellow.soft` | `color.yellow.80` | `color.yellow-dark.80` | Слабая обводка жёлтого акцента без смысловой нагрузки |
| `color.border.accent.yellow.default` | `color.yellow.100` | `color.yellow-dark.90` | Контрастная обводка жёлтого акцента без смысловой нагрузки |
| `color.border.accent.green.soft` | `color.green.60` | `color.green-dark.80` | Слабая обводка зелёного акцента без смысловой нагрузки |
| `color.border.accent.green.default` | `color.green.100` | `color.green-dark.100` | Контрастная обводка зелёного акцента без смысловой нагрузки |
| `color.border.accent.purple.soft` | `color.purple.80` | `color.purple-dark.80` | Слабая обводка фиолетового акцента без смысловой нагрузки |
| `color.border.accent.purple.default` | `color.purple.100` | `color.purple-dark.100` | Контрастная обводка фиолетового акцента без смысловой нагрузки |

## text (32)

| токен | light | dark | описание |
|---|---|---|---|
| `color.text.softest` | `color.gray.90` | `color.gray-dark.80` | Самый слабый по контрасту текст. Подходит для плейсхолдеров в активном состоянии, когда текст начинает набираться и незначительных пояснений. Не для важной информации |
| `color.text.softer` | `color.gray.120` | `color.gray-dark.90` | Используется как третичный текст для плейсхолдеров, helper текстов под инпутами, мета-даты, также может быть использован в качестве дополнительного описания под заголовком на белом фоне |
| `color.text.soft` | `color.gray.130` | `color.gray-dark.110` | Используется как второстепенный текст, например в лейблах инпутов, в заголовках таблиц, для вспомогательного текста толщиной regular  |
| `color.text.default` | `color.gray.150` | `color.gray-dark.150` | Основной цвет текста в интерфейсе, в том числе заголовков |
| `color.text.inverse` | `color.white-100` | `color.gray-dark.20` | Текст на контрастных заливках. В тёмной теме инвертируется |
| `color.text.constant-white` | `color.white-100` | `color.white-100` | Всегда белый текст, не меняется при смене темы |
| `color.text.constant-black` | `color.gray.150` | `color.gray.150` | Всегда тёмный текст, не меняется при смене темы |
| `color.text.brand.default` | `color.blue.120` | `color.blue-dark.120` | Текст бренд-цвета |
| `color.text.brand.hover` | `color.blue.130` | `color.blue-dark.130` | Hover для text/brand/default |
| `color.text.brand.active` | `color.blue.140` | `color.blue-dark.140` | Active для text/brand/default |
| `color.text.brand.constant.default` | `color.blue.120` | `color.blue.120` | Текст бренд-цвета, не меняется при смене темы. Для светлого фона |
| `color.text.danger.default` | `color.red.120` | `color.red-dark.120` | Текст состояния danger/error |
| `color.text.danger.hover` | `color.red.140` | `color.red-dark.130` | Hover для text/danger/default |
| `color.text.danger.active` | `color.red.150` | `color.red-dark.140` | Active для text/danger/default |
| `color.text.danger.constant.default` | `color.red.120` | `color.red.120` | Текст состояния danger/error, не меняется при смене темы. Для светлого фона |
| `color.text.warning.default` | `color.yellow.130` | `color.yellow-dark.110` | Текст состояния warning |
| `color.text.warning.hover` | `color.yellow.140` | `color.yellow-dark.120` | Hover для text/warning/default |
| `color.text.warning.active` | `color.yellow.150` | `color.yellow-dark.130` | Active для text/warning/default |
| `color.text.warning.constant.default` | `color.yellow.150` | `color.yellow.150` | Текст состояния warning, не меняется при смене темы. Для светлого желтого цвета |
| `color.text.success.default` | `color.green.120` | `color.green-dark.120` | Текст состояния success |
| `color.text.success.hover` | `color.green.140` | `color.green-dark.130` | Hover для text/success/default |
| `color.text.success.active` | `color.green.150` | `color.green-dark.140` | Active для text/success/default |
| `color.text.success.constant.default` | `color.green.130` | `color.green.130` | Текст состояния success, не меняется при смене темы. Для светлого фона |
| `color.text.info.default` | `color.blue.120` | `color.blue-dark.120` | Текст информационного состояния |
| `color.text.info.hover` | `color.blue.130` | `color.blue-dark.130` | Hover для text/info/default |
| `color.text.info.active` | `color.blue.140` | `color.blue-dark.140` | Active для text/info/default |
| `color.text.code.default` | `color.pink.100` | `color.pink.100` | Текст в стиле кода |
| `color.text.accent.blue` | `color.blue.120` | `color.blue-dark.120` | Текст синего акцента без смысловой нагрузки. Пара: bg/accent/blue/default |
| `color.text.accent.red` | `color.red.120` | `color.red-dark.120` | Текст красного акцента без смысловой нагрузки. Пара: bg/accent/red/default |
| `color.text.accent.yellow` | `color.yellow.130` | `color.yellow-dark.110` | Текст жёлтого акцента без смысловой нагрузки. Пара: bg/accent/yellow/default |
| `color.text.accent.green` | `color.green.120` | `color.green-dark.120` | Текст зелёного акцента без смысловой нагрузки. Пара: bg/accent/green/default |
| `color.text.accent.purple` | `color.purple.120` | `color.purple-dark.120` | Текст фиолетового акцента без смысловой нагрузки. Пара: bg/accent/purple/default |

## icon (26)

| токен | light | dark | описание |
|---|---|---|---|
| `color.icon.default` | `color.gray.110` | `color.gray-dark.100` | Цвет иконок по умолчанию |
| `color.icon.hover` | `color.gray.130` | `color.gray-dark.120` | Hover для icon/default |
| `color.icon.active` | `color.gray.150` | `color.gray-dark.130` | Active для icon/default |
| `color.icon.inverse` | `color.white-100` | `color.gray-dark.20` | Иконка на контрастных заливках. В тёмной теме инвертируется |
| `color.icon.constant-white` | `color.white-100` | `color.white-100` | Всегда белая иконка, не меняется при смене темы |
| `color.icon.bold.default` | `color.gray.150` | `color.gray-dark.150` | Иконка контрастнее icon/default |
| `color.icon.brand.default` | `color.blue.100` | `color.blue-dark.120` | Иконка бренд-цвета |
| `color.icon.brand.hover` | `color.blue.120` | `color.blue-dark.130` | Hover для icon/brand/default |
| `color.icon.brand.active` | `color.blue.140` | `color.blue-dark.140` | Active для icon/brand/default |
| `color.icon.danger.default` | `color.red.100` | `color.red-dark.100` | Иконка состояния danger/error |
| `color.icon.danger.hover` | `color.red.120` | `color.red-dark.110` | Hover для icon/danger/default |
| `color.icon.danger.active` | `color.red.140` | `color.red-dark.120` | Active для icon/danger/default |
| `color.icon.warning.default` | `color.yellow.110` | `color.yellow-dark.110` | Иконка состояния warning |
| `color.icon.warning.hover` | `color.yellow.120` | `color.yellow-dark.120` | Hover для icon/warning/default |
| `color.icon.warning.active` | `color.yellow.130` | `color.yellow-dark.130` | Active для icon/warning/default |
| `color.icon.success.default` | `color.green.110` | `color.green-dark.100` | Иконка состояния success |
| `color.icon.success.hover` | `color.green.130` | `color.green-dark.120` | Hover для icon/success/default |
| `color.icon.success.active` | `color.green.140` | `color.green-dark.130` | Active для icon/success/default |
| `color.icon.info.default` | `color.blue.100` | `color.blue-dark.100` | Иконка информационного состояния |
| `color.icon.info.hover` | `color.blue.120` | `color.blue-dark.110` | Hover для icon/info/default |
| `color.icon.info.active` | `color.blue.140` | `color.blue-dark.120` | Active для icon/info/default |
| `color.icon.accent.blue` | `color.blue.100` | `color.blue-dark.120` | Иконка синего акцента без смысловой нагрузки |
| `color.icon.accent.red` | `color.red.100` | `color.red-dark.100` | Иконка красного акцента без смысловой нагрузки |
| `color.icon.accent.yellow` | `color.yellow.130` | `color.yellow-dark.110` | Иконка жёлтого акцента без смысловой нагрузки |
| `color.icon.accent.green` | `color.green.110` | `color.green-dark.100` | Иконка зелёного акцента без смысловой нагрузки |
| `color.icon.accent.purple` | `color.purple.100` | `color.purple-dark.100` | Иконка фиолетового акцента без смысловой нагрузки |

## overlay (2)

| токен | light | dark | описание |
|---|---|---|---|
| `color.overlay.default` | `color.gray-alpha.120` | `#1A1C1D` | Экранное перекрытие под модальными диалоговыми окнами |
| `color.overlay.bold` | `#1A1C1D` | `#1A1C1D` | Экранное перекрытие с более сильным приглушением фона. Применяется в lightbox |

## hover (1)

| токен | light | dark | описание |
|---|---|---|---|
| `color.hover.default` | `color.gray-alpha.30` | `color.gray-dark-alpha.50` | Hover по умолчанию для компонентов без собственной шкалы состояний |

## shadow (1)

| токен | light | dark | описание |
|---|---|---|---|
| `color.shadow.default` | `#383B3F` | `#383B3F` | Цвет для эффекта тени |

## gradient (2)

| токен | light | dark | описание |
|---|---|---|---|
| `color.gradient.soft` | `#1A1C1D` | `#1A1C1D` | Цвет для градиента со слабым затемнением. Применяется в lightbox |
| `color.gradient.bold` | `#1A1C1D` | `#1A1C1D` | Цвет для градиента с сильным затемнением. Применяется в lightbox |

## Числа

| токен | значение |
|---|---|
| `opacity.disabled` | 50 |
