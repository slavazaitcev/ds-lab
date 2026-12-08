---
name: btn-icon
description: Спецификация компонента btn-icon Tiny DS (кнопка-иконка со счётчиком и стрелкой; type default и inline; variant default, primary, danger, warning, success; состояния; loading): паспорт, токены по состояниям.
status: draft
source: Figma «Tiny DS (local) v4», node 4390:92295, снято 2026-11-18 (get_metadata, get_design_context и get_variable_defs по вариантам и слоям); версия компонента в Figma 2.3.0; не проверено по коду
version: 0.1.0
updated: 2026-11-18
owner: Зайцев Вячеслав Григорьевич
owner_role: ведущий дизайнер
---

# btn-icon

Кнопка без текста: иконка, необязательный счётчик и стрелка. Два типа (`default`, `inline`), пять вариантов цвета, пять состояний, режим загрузки. Структура файла по `_template.md`; раздел 5 сокращён, потому что заливка, рамка и цифра счётчика не зависят от варианта.

Пометки: **[решение]**, **[открыто]**, **[выведено]** — как в `README.md`.

## 1. Паспорт

| поле | значение |
|---|---|
| Figma | `https://www.figma.com/design/SEMamAp27ikpuiUIcLw6Bp/Tiny-DS--local---v4-?node-id=4390-92295` |
| Версия в Figma | 2.3.0 |
| Документация | `https://autumn.protei.ru/storybook/?path=/story/кнопки-button--icon` (история `icon` компонента Button) |
| Покрыто в этом снятии | `size=medium` (единственный). Токены иконки, стрелки и загрузчика сняты со слоёв для `default`, `primary`, `danger` (все состояния, загрузка), `warning` (enabled, hover, pressed, focus, disabled, загрузка), `success` (enabled, hover, pressed, focus, disabled, загрузка). Токены счётчика сняты для `default`, `primary`, `danger` во всех состояниях; для `warning` и `success` совпадают с токеном иконки того же варианта. `type=inline`: `default` и `primary` в enabled; остальное **[выведено]** по `type=default` |

### 1.1. Родитель цвета

Родитель — сама иконка (`Icon / pencil_24px`). Цвет стрелки и заливка счётчика ссылаются на токен иконки (`color.md`, раздел 7, п. 4). Токен родителя зависит от варианта и состояния.

| вариант | родитель (иконка) | на что ссылаются остальные элементы |
|---|---|---|
| `default` | `color.icon.default` | стрелка и заливка счётчика: тот же токен; цифра счётчика `color.text.inverse` |
| `primary` | `color.icon.brand.default` | как выше |
| `danger` | `color.icon.danger.default` | как выше |
| `warning` | `color.icon.warning.default` | как выше |
| `success` | `color.icon.success.default` | как выше |

Заливки кнопки нет ни в одном варианте и состоянии: `color.bg.transparent`.

### 1.2. Привязанные токены (сводка)

| группа | токены |
|---|---|
| `bg` | `color.bg.transparent` |
| `border` | `color.border.brand.softer` (focus) |
| `text` | `color.text.inverse` |
| `icon` | `color.icon.{default,hover,active}`, `color.icon.brand.{default,hover,active}`, `color.icon.danger.{default,hover,active}`, `color.icon.warning.{default,hover,active}`, `color.icon.success.{default,hover,active}` |
| числа и типографика | `opacity.disabled` (50), `P/Regular` (Roboto Regular 14/20), размер иконки 20 |

### 1.3. Отклонения

| # | где | что отклоняется | как сделано в макете | статус |
|---|---|---|---|---|
| 1 | свойства | в `button` статус задают три булевых свойства (`isdanger`, `iswarning`, `issuccess`), здесь один `variant`; `primary` здесь — синий (`brand`) цвет иконки без заливки, а не залитая кнопка | `variant`: `default`, `primary`, `danger`, `warning`, `success` | **[открыто]**: считать нормой |
| 2 | hover, pressed | у компонента без заливки по `color.md` (раздел 4) hover берётся из `color.hover.default`; здесь собственная шкала на группе `icon` | `color.icon.*.hover` и `color.icon.*.active` вместо `color.hover.default` | **[открыто]**: считать нормой |
| 3 | disabled | вариант теряется: токены иконки во всех вариантах заменены на `color.icon.default`, плюс `opacity.disabled` на всём компоненте | см. раздел 5 | **[открыто]**: ожидаемо ли двойное ослабление |
| 4 | `warning`, цифра счётчика | белая цифра `color.text.inverse` на жёлтой заливке `color.icon.warning.default` (#ecac2e), контраст низкий; в `button` на жёлтом использован тёмный `color.text.warning.constant.default` | `color.text.inverse` | **[открыто]**: проверить контраст |

Focus в этой таблице не отклонение: фокус может быть отдельным элементом (focus-ring) или сделан через stroke. В `btn-icon` это stroke 4 на самом компоненте. Токен `color.border.brand.softer` общий для всех вариантов **[решение]**; способ реализации автор приведёт к одному виду позже.

## 2. Анатомия

Слои слева направо.

| элемент | слой в Figma | обязательный | управляется свойством |
|---|---|---|---|
| Иконка | `Icon / pencil_24px` (слот `changeIcon`) | нет, по умолчанию показана | `changeIcon` |
| Счётчик | `counter`, внутри текст «2» | нет, по умолчанию показан | `counter` |
| Стрелка | `toggle-arrow` | нет, по умолчанию показана | `arrow` |
| Загрузчик | `.loader` (20×20, внутри 12.67×12.67) | только при `isloading=true`; остальные элементы в этом режиме скрыты | `isloading` |

## 3. Свойства и варианты

| свойство | значения | по умолчанию | примечание |
|---|---|---|---|
| `type` | `default`, `inline` | `default` | `inline` отличается только отступами (раздел 4) |
| `size` | `medium` | `medium` | в наборе только `medium` |
| `variant` | `default`, `primary`, `danger`, `warning`, `success` | `default` | |
| `state` | `enabled`, `hover`, `pressed`, `focus`, `disabled` | `enabled` | |
| `isloading` | `true`, `false` | `false` | в наборе только `enabled` |
| `arrow`, `counter` | boolean | `true`, `true` | в режиме загрузки не применяются |
| `changeIcon` | слот | пусто | заменяет иконку по умолчанию |

Допустимые сочетания: набор полный по `type` × `variant` × `state` (без загрузки); `isloading=true` только в `enabled`. Нарисованы 50 вариантов.

## 4. Метрики

| параметр | значение | токен |
|---|---|---|
| Высота | `default` 36 (20 + 2×8); `inline` 20 | значение без токена |
| Ширина | 72 с иконкой, счётчиком и стрелкой; с загрузчиком 36 | значение без токена |
| Отступы | `default` 8 со всех сторон; `inline` 8 по горизонтали, по вертикали 0 | значение без токена |
| Зазор | 4 | значение без токена |
| Скругление | focus 8; счётчик 13 | значение без токена |
| Обводка | только focus: 4 (внутри габарита, размер не меняется) | значение без токена |
| Иконка | 20×20 | значение без токена |
| Счётчик | круг 20×20 | значение без токена |
| Стрелка | 8×4 | значение без токена |
| Загрузчик | контейнер 20×20 | значение без токена |
| Типографика | цифра счётчика Roboto Regular 14/20 | `P/Regular` |

## 5. Токены по состояниям

Не зависит от варианта: заливка `color.bg.transparent`; рамка только в focus: 4, `color.border.brand.softer`; цифра счётчика `color.text.inverse`. В hover курсор `pointer`.

Иконка, стрелка и заливка счётчика (один токен, родитель — иконка):

| вариант | enabled | hover | pressed | focus | disabled |
|---|---|---|---|---|---|
| `default` | `color.icon.default` | `color.icon.hover` | `color.icon.active` | `color.icon.default` | `color.icon.default` |
| `primary` | `color.icon.brand.default` | `color.icon.brand.hover` | `color.icon.brand.active` | `color.icon.brand.default` | `color.icon.default` |
| `danger` | `color.icon.danger.default` | `color.icon.danger.hover` | `color.icon.danger.active` | `color.icon.danger.default` | `color.icon.default` |
| `warning` | `color.icon.warning.default` | `color.icon.warning.hover` | `color.icon.warning.active` | `color.icon.warning.default` | `color.icon.default` |
| `success` | `color.icon.success.default` | `color.icon.success.hover` | `color.icon.success.active` | `color.icon.success.default` | `color.icon.default` |

Прозрачность: `opacity.disabled` (50) на всём компоненте в `disabled`.

`isloading=true` (все варианты, только `enabled`): содержимое заменено `.loader`, заливка `color.bg.transparent`, цвет загрузчика: токен иконки варианта в enabled (`color.icon.default`, `color.icon.brand.default`, `color.icon.danger.default`, `color.icon.warning.default`, `color.icon.success.default`).

`type=inline`: токены те же, меняются только отступы (сняты `default` и `primary` в enabled; остальное **[выведено]**).

## 6. Правила переноса (для LLM)

1. **Родитель — иконка.** Токен цвета выбирается для иконки: `color.icon.{variant}.{state}` (для `default` без подгруппы). Стрелка и заливка счётчика берут тот же токен.
2. **Кнопка прозрачна** во всех состояниях; заливку не добавлять.
3. **Состояния — шкала `default → hover → active` по группе `icon`.** `pressed` в Figma соответствует `active` в токенах. `focus` и `disabled` в шкалу не входят.
4. **Focus** добавляет только рамку 4, `color.border.brand.softer`, цвет не меняет, для всех вариантов.
5. **Disabled** — `opacity.disabled` на всё плюс `color.icon.default` вместо цвета варианта.
6. Цифра счётчика всегда `color.text.inverse`.
7. Чего не делать: не ссылаться на примитивы, не переносить логику статусов из `button` (`isdanger` и др.) без решения автора.

## 7. Открытые вопросы

- **[открыто]** Отклонения 1–4 из раздела 1.3: какие считать нормой, а какие чинить.
- **[открыто]** Размеры: в наборе только `size=medium`.
- **[открыто]** Не сняты напрямую и помечены **[выведено]**: `type=inline` кроме `default` и `primary` в enabled.
