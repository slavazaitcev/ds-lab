---
name: button
description: Спецификация компонента button Tiny DS (варианты primary, secondary, light, outline, text; состояния; статусы danger, warning, success; loading): паспорт, токены по состояниям.
status: draft
source: Figma «Tiny DS (local) v4», node 4390:88995, снято 2026-11-18 (get_variable_defs и get_design_context по вариантам); версия компонента в Figma 1.2.2; не проверено по коду
version: 0.1.0
updated: 2026-11-18
owner: Зайцев Вячеслав Григорьевич
owner_role: ведущий дизайнер
---

# button

Кнопка действия. Пять визуальных вариантов, пять состояний, три статуса, режим загрузки. Структура файла — по `_template.md`.

Пометки: **[решение]**, **[открыто]** — как в `README.md`; **[выведено]** — не снято с макета напрямую, перенесено по аналогии с соседним вариантом.

## 1. Паспорт

| поле | значение |
|---|---|
| Figma | `https://www.figma.com/design/SEMamAp27ikpuiUIcLw6Bp/Tiny-DS--local---v4-?node-id=4390-88995` |
| Версия в Figma | 1.2.2 |
| Документация | `https://autumn.protei.ru/storybook/?path=/docs/кнопки-button--documentation` |
| Покрыто в этом снятии | `size=medium` (единственный размер в наборе), 5 вариантов × 5 состояний × статусы × `isloading`. Напрямую сняты: все варианты в состоянии по умолчанию (`isdanger=false`), все состояния `primary`, `secondary`, `light`, `outline`, `text`; `danger` для `primary` (enabled, hover, pressed, disabled), `outline` и `text` (все состояния); `warning` у `primary` (enabled, hover, focus, disabled); `success` у `primary` (enabled, disabled). Остальное **[выведено]** |

### 1.1. Родитель цвета

Родитель — токен, от которого остальные элементы берут цвет.

| вариант | родитель | на что ссылаются остальные элементы |
|---|---|---|
| `primary` | `color.bg.brand.default` (заливка) | текст `color.text.constant-white`; счётчик: заливка `color.text.constant-white`, цифра `color.text.brand.constant.default`; иконка `color.icon.inverse` |
| `secondary` | `color.text.brand.default` (текст) | иконка и заливка счётчика берут `color.text.brand.default`; цифра счётчика `color.text.inverse`; заливка кнопки `color.bg.brand.soft.default` |
| `light` | `color.text.brand.default` (текст) | как `secondary`, но заливка в enabled `color.bg.transparent` |
| `outline` | `color.text.brand.default` (текст) | рамка и заливка счётчика `color.text.brand.default`; цифра `color.text.inverse`; иконка `color.icon.accent.blue` (отклонение 2) |
| `text` | `color.text.brand.default` (текст) | иконка, заливка счётчика берут `color.text.brand.default`; цифра `color.text.inverse`; заливки и рамки нет |

Для статусов (`isdanger`, `iswarning`, `issuccess`) родитель тот же, `brand` заменяется на статус: у `primary` `color.bg.{status}.bold.default`, у `outline` и `text` `color.text.{status}.default`.

### 1.2. Привязанные токены (сводка)

| группа | токены |
|---|---|
| `bg` | `color.bg.brand.{default,hover,active}`, `color.bg.brand.soft.{default,hover,active}`, `color.bg.brand.softer.{hover,active}`, `color.bg.danger.bold.{default,hover,active}`, `color.bg.warning.bold.{default,hover,active}`, `color.bg.success.bold.{default,hover,active}`, `color.bg.danger.{hover,active}`, `color.bg.warning.{hover,active}`, `color.bg.success.{hover,active}`, `color.bg.neutral.bolder.default`, `color.bg.transparent` |
| `border` | `color.border.brand.softer`, `color.border.danger.soft`, `color.border.warning.soft`, `color.border.success.soft` |
| `text` | `color.text.constant-white`, `color.text.inverse`, `color.text.softer`, `color.text.softest`, `color.text.brand.{default,hover,active}`, `color.text.brand.constant.default`, `color.text.{danger,warning,success}.{default,hover,active}`, `color.text.{danger,warning,success}.constant.default` |
| `icon` | `color.icon.inverse`, `color.icon.accent.blue` |
| числа и типографика | `opacity.disabled` (50), размер иконки `m` (20), `P/Medium` (Roboto Medium 14/20), `P/Regular` (Roboto Regular 14/20) |

### 1.3. Отклонения

| # | где | что отклоняется | как сделано в макете | статус |
|---|---|---|---|---|
| 1 | `primary`, иконка | иконка берёт `color.icon.inverse`, а текст в том же состоянии `color.text.constant-white`: в тёмной теме `inverse` меняет цвет, `constant-white` нет | иконка `color.icon.inverse`, текст `color.text.constant-white` | **[открыто]**: намеренно ли |
| 2 | `outline`, иконка | у остальных вариантов без заливки иконка идёт от родителя `color.text.brand.default`, здесь отдельный токен | иконка `color.icon.accent.blue` | **[открыто]**: намеренно ли; `accent` по `color.md` раздел 6 — цвет без смысловой нагрузки, а не бренд |
| 3 | `light`, hover и pressed | компонент без собственной шкалы состояний по `color.md` (раздел 4) берёт `color.hover.default`, здесь используется шкала `bg.brand.soft` | hover `color.bg.brand.soft.hover`, pressed `color.bg.brand.soft.active` | **[открыто]**: считать нормой |
| 4 | `outline`, hover и pressed | заливка из шкалы `softer`, а не `soft`, как у `secondary` и `light` | hover `color.bg.brand.softer.hover`, pressed `color.bg.brand.softer.active` | **[открыто]** |
| 5 | `disabled` | эффект отключения собран из двух приёмов: у `primary` и `secondary` смена заливки на `color.bg.neutral.bolder.default` и ещё `opacity.disabled`; у `light`, `outline`, `text` смена цвета текста на `color.text.softer` и ещё `opacity.disabled` | см. раздел 5 | **[открыто]**: ожидаемо ли двойное ослабление |
| 6 | `secondary`, `disabled` | выглядит как `primary` в disabled (такие же токены), хотя в enabled заливки разные | `color.bg.neutral.bolder.default`, текст `color.text.constant-white`, цифра счётчика `color.text.softest` | **[открыто]** |
| 7 | `mark` | заливка без токена | `#a273eb`, скругление 4, размер 14 | **[открыто]**: прямой цвет |
| 8 | `warning`, текст | у `primary` в `warning` текст тёмный из `constant` | `color.text.warning.constant.default`; совпадает с исключением жёлтой заливки из `color.md`, раздел 6 | **[решение]** |
| 9 | `focus` | сдвиг размеров: у `text` в focus высота 28 вместо 20 и ширина 122 вместо 114 (рамка 4 добавляется снаружи); у остальных вариантов рамка внутри, размер не меняется | рамка 4, `color.border.brand.softer` | **[открыто]** |

## 2. Анатомия

Слои слева направо.

| элемент | слой в Figma | обязательный | управляется свойством |
|---|---|---|---|
| Маркер | `mark` | нет | `mark` |
| Иконка слева | `Icon / cash-banknote-off_24px` (слот `slotIconbefore`) | нет, по умолчанию показана | `iconbefore` |
| Текст | текстовый слой, по умолчанию «Button» | да | `text` |
| Счётчик | `counter` | нет, по умолчанию показан | `counter` |
| Иконка справа | `Icon / pencil_24px` (слот `slotIconafter`) | нет | `iconafter` |
| Стрелка | `toggle-arrow` | нет, по умолчанию показана | `arrow` |
| Загрузчик | `.loader` (24×24) | только при `isloading=true`; все остальные элементы в этом режиме скрыты | `isloading` |

## 3. Свойства и варианты

| свойство | значения | по умолчанию | примечание |
|---|---|---|---|
| `size` | `medium` | `medium` | в наборе только `medium` |
| `variant` | `primary`, `secondary`, `light`, `outline`, `text` | `primary` | |
| `state` | `enabled`, `hover`, `pressed`, `focus`, `disabled` | `enabled` | |
| `isdanger` | `true`, `false` | `false` | только `primary`, `outline`, `text` |
| `iswarning` | `true`, `false` | `false` | только `primary`, `outline`, `text` |
| `issuccess` | `true`, `false` | `false` | только `primary`, `outline`, `text` |
| `isloading` | `true`, `false` | `false` | в наборе только `enabled` и `disabled` |
| `iconbefore`, `iconafter`, `counter`, `arrow`, `mark` | boolean | `true`, `false`, `true`, `true`, `false` | |
| `text` | строка | `Button` | |
| `slotIconbefore`, `slotIconafter` | слот | пусто | заменяют иконку по умолчанию |

Допустимые сочетания: статусы `isdanger`, `iswarning`, `issuccess` взаимоисключающие. У `secondary` и `light` статусов нет. С `isloading=true` в макете есть состояния `enabled` и `disabled`; `hover`, `pressed`, `focus` в режиме загрузки не нарисованы.

## 4. Метрики

| параметр | значение | токен |
|---|---|---|
| Высота | 36 (20 строка + 2×8 отступ); у `text` без загрузки 20 | значение без токена |
| Отступы | 16 по горизонтали, 8 по вертикали; у `text` нет | значение без токена |
| Зазор между элементами | 8 | значение без токена |
| Скругление | 8; счётчик 13 | значение без токена |
| Обводка | `outline`: 1; `focus`: 4 | значение без токена |
| Иконка | 20×20 | `m` |
| Счётчик | круг 20×20 | значение без токена |
| Стрелка | 8×4 | значение без токена |
| Загрузчик | 24×24; кнопка с загрузчиком фиксированной ширины (146; у `text` 114) и высоты 36 | значение без токена |
| Текст | Roboto Medium 14/20; цифра счётчика Roboto Regular 14/20 | `P/Medium`, `P/Regular` |

## 5. Токены по состояниям

Запись «=» означает «как в enabled».

### variant=primary

| элемент | enabled | hover | pressed | focus | disabled |
|---|---|---|---|---|---|
| заливка | `color.bg.brand.default` | `color.bg.brand.hover` | `color.bg.brand.active` | `color.bg.brand.default` | `color.bg.neutral.bolder.default` |
| рамка | нет | нет | нет | 4, `color.border.brand.softer` | нет |
| текст | `color.text.constant-white` | = | = | = | `color.text.constant-white` |
| иконка | `color.icon.inverse` | = | = | = | **[открыто]** |
| счётчик: заливка / цифра | `color.text.constant-white` / `color.text.brand.constant.default` | = | = | = | `color.text.constant-white` / `color.text.softest` |

Прозрачность в disabled: `opacity.disabled` (50) на всей кнопке.

`isloading=true`: заливка как в состоянии (`color.bg.brand.default` в enabled, `color.bg.neutral.bolder.default` в disabled), содержимое заменено загрузчиком; токен цвета загрузчика **[открыто]**.

### variant=primary, статусы

| статус | заливка enabled / hover / pressed | текст | цифра счётчика | рамка focus |
|---|---|---|---|---|
| `isdanger` | `color.bg.danger.bold.default` / `.hover` / `.active` | `color.text.constant-white` | `color.text.danger.constant.default` | `color.border.danger.soft` **[выведено]** |
| `iswarning` | `color.bg.warning.bold.default` / `.hover` / `.active` | `color.text.warning.constant.default` **[выведено]**: в наборе токенов рядом есть и `color.text.constant-white` | **[открыто]** | `color.border.warning.soft` |
| `issuccess` | `color.bg.success.bold.default` / `.hover` / `.active` | `color.text.constant-white` | `color.text.success.constant.default` | `color.border.success.soft` **[выведено]** |

В disabled все статусы `primary` выглядят как `primary` по умолчанию (`color.bg.neutral.bolder.default`, `opacity.disabled`); для `isdanger` и `iswarning` подтверждено, для `issuccess` **[выведено]**.

### variant=secondary

| элемент | enabled | hover | pressed | focus | disabled |
|---|---|---|---|---|---|
| заливка | `color.bg.brand.soft.default` | `color.bg.brand.soft.hover` | `color.bg.brand.soft.active` | `color.bg.brand.soft.default` | `color.bg.neutral.bolder.default` |
| рамка | нет | нет | нет | 4, `color.border.brand.softer` | нет |
| текст, иконка | `color.text.brand.default` | = | = | = | `color.text.constant-white` |
| счётчик: заливка / цифра | `color.text.brand.default` / `color.text.inverse` | = | = | = | `color.text.constant-white` / `color.text.softest` |

`opacity.disabled` на всей кнопке в disabled. Статусов нет.

### variant=light

| элемент | enabled | hover | pressed | focus | disabled |
|---|---|---|---|---|---|
| заливка | `color.bg.transparent` | `color.bg.brand.soft.hover` | `color.bg.brand.soft.active` | `color.bg.transparent` | нет |
| рамка | нет | нет | нет | 4, `color.border.brand.softer` | нет |
| текст, иконка | `color.text.brand.default` | = | = | = | `color.text.softer` |
| счётчик: заливка / цифра | `color.text.brand.default` / `color.text.inverse` | = | = | = | **[открыто]**: в наборе есть `color.text.constant-white` |

`opacity.disabled` на всей кнопке в disabled. Статусов нет.

### variant=outline

| элемент | enabled | hover | pressed | focus | disabled |
|---|---|---|---|---|---|
| заливка | `color.bg.transparent` | `color.bg.brand.softer.hover` | `color.bg.brand.softer.active` | `color.bg.transparent` | `color.bg.transparent` |
| рамка | 1, `color.text.brand.default` | **[открыто]** | **[открыто]** | 4, `color.border.brand.softer` | **[открыто]** |
| текст | `color.text.brand.default` | = | = | = | `color.text.softer` |
| иконка | `color.icon.accent.blue` | = | = | = | **[открыто]** |
| счётчик: заливка / цифра | `color.text.brand.default` / `color.text.inverse` | = | = | = | `color.text.softer` / `color.text.inverse` **[выведено]** |

`opacity.disabled` на всей кнопке в disabled.

Статусы:

| статус | текст и рамка enabled | заливка hover / pressed | рамка focus |
|---|---|---|---|
| `isdanger` | `color.text.danger.default` | `color.bg.danger.hover` / `color.bg.danger.active` | 4, `color.border.danger.soft` |
| `iswarning` | `color.text.warning.default` **[выведено]** | `color.bg.warning.hover` / `color.bg.warning.active` **[выведено]** | `color.border.warning.soft` **[выведено]** |
| `issuccess` | `color.text.success.default` **[выведено]** | `color.bg.success.hover` / `color.bg.success.active` **[выведено]** | `color.border.success.soft` **[выведено]** |

В disabled статусы выглядят как `outline` по умолчанию (`color.text.softer`) — подтверждено для `isdanger`.

### variant=text

| элемент | enabled | hover | pressed | focus | disabled |
|---|---|---|---|---|---|
| заливка | нет | нет | нет | нет | нет |
| рамка | нет | нет | нет | 4, `color.border.brand.softer` | нет |
| текст, иконка | `color.text.brand.default` | `color.text.brand.hover` | `color.text.brand.active` | `color.text.brand.default` | `color.text.softer` |
| счётчик: заливка / цифра | `color.text.brand.default` / `color.text.inverse` | `color.text.brand.hover` **[выведено]** / `color.text.inverse` | `color.text.brand.active` **[выведено]** / `color.text.inverse` | `color.text.brand.default` / `color.text.inverse` | **[открыто]** |

`opacity.disabled` на всей кнопке в disabled.

Статусы:

| статус | текст enabled / hover / pressed | рамка focus |
|---|---|---|
| `isdanger` | `color.text.danger.default` / `.hover` / `.active` | 4, `color.border.danger.soft` |
| `iswarning` | `color.text.warning.default` / `.hover` / `.active` **[выведено]** | `color.border.warning.soft` **[выведено]** |
| `issuccess` | `color.text.success.default` / `.hover` / `.active` **[выведено]** | `color.border.success.soft` **[выведено]** |

В disabled статусы выглядят как `text` по умолчанию (`color.text.softer`) — подтверждено для `isdanger`.

## 6. Правила переноса (для LLM)

1. **Родитель определяет всё.** У `primary` цвет задаёт заливка (`color.bg.*.bold` или `color.bg.brand`), текст ставится от поверхности (`color.text.constant-white`, на жёлтой заливке `color.text.warning.constant.default`). У остальных вариантов родитель текст: иконка, рамка и заливка счётчика берут тот же токен.
2. **Статус = замена слова в имени токена.** `brand` на `danger`, `warning` или `success`. Только у `primary` заливка идёт через `bold`.
3. **Состояния строятся двумя способами.** Либо меняется заливка по шкале `default → hover → active` (`primary`, `secondary`, `light`, `outline`), либо меняется цвет текста по той же шкале (`text`).
4. **`pressed` в Figma соответствует `active` в токенах.**
5. **Focus** не меняет заливку и цвет текста: добавляется рамка 4, `color.border.{status}.softer` для `brand` и `color.border.{status}.soft` для статусов.
6. **Disabled** задаётся отдельно от шкалы состояний: `opacity.disabled` на всю кнопку плюс смена токена (см. отклонение 5).
7. Чего не делать: не ссылаться на примитивы, не выравнивать отклонения из раздела 1.3 без решения автора.

## 7. Открытые вопросы

- **[открыто]** Отклонения 1–7 и 9 из раздела 1.3: какие считать нормой, а какие чинить.
- **[открыто]** Цвет загрузчика (`.loader`) для всех вариантов.
- **[открыто]** Рамка `outline` в hover, pressed, disabled (в enabled — `color.text.brand.default`).
- **[открыто]** Размеры кнопки: в наборе только `size=medium`, остальных размеров нет.
- **[открыто]** Не сняты напрямую и помечены **[выведено]**: `warning` и `success` в `outline` и `text`; `success` у `primary` во всех состояниях кроме enabled и disabled; `warning` у `primary` в pressed; `danger` у `primary` в focus.
