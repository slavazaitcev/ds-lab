---
name: input
description: Спецификация компонента input Tiny DS — однострочное поле с подписью, иконками и обратной связью; плейсхолдер, статусы и состояния.
status: draft
source: Figma «Tiny DS (local) v4», node 4421:102610, снято 2026-11-19 (get_metadata, get_variable_defs, чтение свойств и привязок всех 20 вариантов через Plugin API); версия компонента в Figma v2.3.0; не проверено по коду
version: 0.1.0
updated: 2026-11-19
owner: Зайцев Вячеслав Григорьевич
owner_role: ведущий дизайнер
---

# input

Однострочное поле ввода с необязательными подписью, отметкой обязательности, информационной иконкой, иконками внутри поля и текстом обратной связи. Структура файла по `_template.md`.

Пометки **[решение]**, **[открыто]**, **[выведено]** — как в `README.md` и `_template.md`.

## 1. Паспорт

| поле | значение |
|---|---|
| Figma | `https://www.figma.com/design/SEMamAp27ikpuiUIcLw6Bp/Tiny-DS--local---v4-?node-id=4421-102610` |
| Версия в Figma | v2.3.0 (описание набора) |
| Документация | **[открыто]**: ссылка в наборе не указана; с кодом не сверено |
| Покрыто в этом снятии | Все 20 нарисованных вариантов: обычное поле с `placeholder=true` и `false`, а также `isdanger`, `iswarning`, `issuccess` с `placeholder=false`; четыре состояния в каждой группе. Токены сняты со слоёв всех вариантов. Сочетания нескольких статусов и статусы с плейсхолдером в наборе отсутствуют |

### 1.1. Родитель цвета

**Родителя нет.** Он не указан явно, и для этого компонента нет подтверждённого схожего паттерна с родителем. По правилу `color.md`, раздел 7, каждый элемент берёт токен из своей семантической группы: заливка из `bg`, рамка из `border`, текст из `text`, иконки из `icon`. Статус меняет заливку, рамку и текст обратной связи, но не цвет подписи, значения и иконок.

### 1.2. Привязанные токены (сводка)

| группа | токены |
|---|---|
| `bg` | `color.bg.input.default`, `color.bg.danger.default`, `color.bg.warning.default`, `color.bg.success.default` |
| `border` | `color.border.input.default`, `color.border.brand.default`, `color.border.brand.softer`, `color.border.danger.default`, `color.border.warning.default`, `color.border.success.default` |
| `text` | `color.text.default`, `color.text.soft`, `color.text.softer`, `color.text.softest`, `color.text.danger.default`, `color.text.warning.default`, `color.text.success.default` |
| `icon` | `color.icon.default` (привязан к рисункам иконок внутри экземпляров) |
| прозрачность и типографика | `opacity.disabled` (50); `P/Regular` (Roboto Regular 14/20); `Caption 1/Regular` (Roboto Regular 13/16) |

### 1.3. Отклонения

| # | где | что отклоняется | как сделано в макете | статус |
|---|---|---|---|---|
| 1 | статусы, `active` и `focus` | заливка и рамка теряют статус, хотя текст обратной связи сохраняет его | `color.bg.input.default` + `color.border.brand.default` при любом статусе; в `focus` общий `color.border.brand.softer` | **[открыто]**: намеренно ли |
| 2 | плейсхолдер, `active` и `focus` | текст становится менее контрастным, чем в `enabled` | `color.text.softest` вместо `color.text.softer` | **[открыто]**: намеренно ли |
| 3 | `disabled` | токены текста и статусных цветов сохраняются, дополнительно ослабляется весь компонент | `opacity.disabled` на корне (50) | **[открыто]**: проверить читаемость |

## 2. Анатомия

| элемент | слой в Figma | обязательный | управляется свойством |
|---|---|---|---|
| Подпись | `label-container` → `Label` | нет, по умолчанию показана | `label`, `✏️ label text` |
| Отметка обязательности | `* required` либо `required` → `*` | нет, по умолчанию показана | `↳ * required` |
| Информационная иконка | `context-help-icon` → `Icon / info-circle_16px` | нет, по умолчанию показана | `↳ infoicon` |
| Оболочка поля | `input-container` | да | нет |
| Иконка до текста | `Icon / calendar-week_24px` | нет, по умолчанию показана | `⚙️ iconbefore`, `↳ slot iconbefore` |
| Значение или плейсхолдер | `input` → `✏️ {inputText}` | нет, по умолчанию показан | `text`, `✏️ input text`; способ отображения — `placeholder` |
| Каретка | `.Caret` | только в нарисованных `active` и `focus` | `state` |
| Иконка после текста | `btn-icon-container` → `Icon / pencil_24px` | нет, по умолчанию показана | `⚙️ iconafter`, `↳ slot iconafter` |
| Текст обратной связи | `Feedback` → `Feedback value` | нет, по умолчанию показан | `feedback`, `✏️ feedback text` |

## 3. Свойства и варианты

| свойство | значения | по умолчанию | примечание |
|---|---|---|---|
| `size` | `medium` | `medium` | единственный размер в наборе |
| `state` | `enabled`, `active`, `focus`, `disabled` | `enabled` | |
| `placeholder` | `true`, `false` | `false` | `true` нарисован только без статусов |
| `isdanger`, `iswarning`, `issuccess` | `true`, `false` | `false` | нарисованы только по одному статусу одновременно |
| `label`, `feedback`, `text` | boolean | `true` | видимость подписи, обратной связи и текста внутри поля |
| `⚙️ iconbefore`, `⚙️ iconafter`, `↳ * required`, `↳ infoicon` | boolean | `true` | видимость дополнительных элементов |
| `↳ slot iconbefore`, `↳ slot iconafter` | instance swap | иконки из раздела 2 | замена иконок внутри поля |
| `✏️ input text`, `✏️ label text`, `✏️ feedback text` | строка | `Value`, `Label`, `Feedback value` | |

Допустимые сочетания в макете: 4 состояния для обычного поля с плейсхолдером, 4 для обычного поля со значением и по 4 для трёх статусов со значением. Всего 20 вариантов. Другие сочетания не документированы как поддерживаемые.

## 4. Метрики

| параметр | значение | токен |
|---|---|---|
| Размер варианта в макете | 253×84 при показанных подписи и обратной связи | значение без токена |
| Подпись | высота 20; промежуток до блока поля 6 | значение без токена |
| `input-container` | высота 36; отступы 12 слева и справа; зазор 8 | значение без токена |
| Рамка и скругление поля | рамка 1; скругление 8 | значение без токена |
| Внутренний слой `input` | отступы 8 сверху и снизу | значение без токена |
| Иконки внутри поля | 20×20 | значение без токена |
| Информационная иконка | 16×16 | значение без токена |
| `Feedback` | высота 22: отступ сверху 6 + строка текста 16 | значение без токена |
| `focus-ring` | рамка 4, скругление 8; габариты компонента не меняются | значение без токена |
| Типографика | подпись и значение 14/20; обратная связь 13/16 | `P/Regular`, `Caption 1/Regular` |

## 5. Токены по состояниям

`=` означает тот же токен, что в `enabled`. Таблицы описывают реальные привязки макета, а не предлагаемое исправление.

### Обычное поле

| элемент | enabled | active | focus | disabled |
|---|---|---|---|---|
| заливка | `color.bg.input.default` | = | = | = |
| рамка | `color.border.input.default` | `color.border.brand.default` | `color.border.brand.default` | `color.border.input.default` |
| `focus-ring` | — | — | `color.border.brand.softer` | — |
| введённое значение (`placeholder=false`) | `color.text.default` | = | = | = |
| плейсхолдер (`placeholder=true`) | `color.text.softer` | `color.text.softest` | `color.text.softest` | `color.text.softer` |
| обратная связь | `color.text.soft` | = | = | = |

В `active` и `focus` показана каретка с `color.text.default`. В `disabled` на всём компоненте дополнительно `opacity.disabled` (50).

### Статусы (`placeholder=false`)

| статус | заливка / рамка в `enabled` | заливка / рамка в `active` и `focus` | заливка / рамка в `disabled` | обратная связь во всех состояниях |
|---|---|---|---|---|
| `isdanger=true` | `color.bg.danger.default` / `color.border.danger.default` | `color.bg.input.default` / `color.border.brand.default` | как в `enabled` + `opacity.disabled` | `color.text.danger.default` |
| `iswarning=true` | `color.bg.warning.default` / `color.border.warning.default` | `color.bg.input.default` / `color.border.brand.default` | как в `enabled` + `opacity.disabled` | `color.text.warning.default` |
| `issuccess=true` | `color.bg.success.default` / `color.border.success.default` | `color.bg.input.default` / `color.border.brand.default` | как в `enabled` + `opacity.disabled` | `color.text.success.default` |

В `focus` у каждого статуса дополнительно `focus-ring` с `color.border.brand.softer`. Во всех вариантах подпись — `color.text.soft`, введённое значение — `color.text.default`, звёздочка — `color.text.danger.default`, рисунки иконок — `color.icon.default`.

## 6. Правила переноса (для LLM)

1. **Родителя цвета нет.** Заливка, рамка, текст и иконки берут токены из собственных групп.
2. В обычном поле основа — `color.bg.input.default` и `color.border.input.default`; в `active` и `focus` рамка становится `color.border.brand.default`.
3. Статусная заливка и рамка показаны в `enabled` и `disabled`. В `active` и `focus` возвращаются обычная заливка и брендовая рамка; текст обратной связи сохраняет статусный токен. Не исправлять это отклонение без решения автора.
4. `focus` добавляет отдельное кольцо `color.border.brand.softer`; `active` — только каретку и брендовую рамку. Каретка также показана в `focus`.
5. `disabled` — `opacity.disabled` на весь компонент. Варианты со статусом сохраняют статусные заливку и рамку под этой прозрачностью.
6. Не ссылаться из компонента на примитивы и не выводить ненарисованные сочетания как подтверждённые.

## 7. Открытые вопросы

- **[открыто]** Отклонения 1–3 из раздела 1.3: какие считать намеренным поведением, какие изменить.
- **[открыто]** Нет статусных вариантов с `placeholder=true`, других размеров и сочетаний нескольких статусов.
- **[открыто]** Название `Feedback` применяется и к нейтральному тексту, и к статусным сообщениям. Роль текста в конкретных сценариях по одному макету не определена.
- **[открыто]** Поведение компонента в коде и ссылка на документацию пока не проверены.
