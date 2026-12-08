---
name: callout
description: Спецификация компонента callout Tiny DS (блок обратной связи с индикатором, иконкой, заголовком и описанием; варианты Default, Info, Danger, Warning, Success): паспорт, токены по вариантам.
status: draft
source: Figma «Tiny DS (local) v4», node 4421:99252, снято 2026-11-18 (get_metadata, get_variable_defs по слоям каждого варианта, чтение свойств и привязок через Plugin API); версия компонента в Figma v2.0.0; не проверено по коду
version: 0.1.0
updated: 2026-11-18
owner: Зайцев Вячеслав Григорьевич
owner_role: ведущий дизайнер
---

# callout

Информационный блок с цветным индикатором слева, иконкой, заголовком и описанием. Пять вариантов цвета, интерактивных состояний нет. Структура файла по `_template.md`; раздел 5 строится по вариантам, а не по состояниям.

Пометки: **[решение]**, **[открыто]**, **[выведено]** — как в `README.md`.

## 1. Паспорт

| поле | значение |
|---|---|
| Figma | `https://www.figma.com/design/SEMamAp27ikpuiUIcLw6Bp/Tiny-DS--local---v4-?node-id=4421-99252` |
| Версия в Figma | v2.0.0 (описание набора) |
| Документация | `https://autumn.protei.ru/storybook/?path=/docs/обратная-связь-callout--documentation` |
| Покрыто в этом снятии | `Size=Medium` (единственный), все 5 значений `Variant`. Токены сняты со всех слоёв каждого варианта; [выведено] нет |

Имя набора в Figma «callout » (с пробелом в конце); имя файла без пробела.

### 1.1. Родитель цвета

**[решение]** Родителя нет. Правило автора: если родитель не указан явно и по паттерну нет схожести с компонентом, где он есть, все элементы назначаются по названию своих семантических групп (`color.md`, раздел 7, п. 1).

| вариант | родитель | как назначаются элементы |
|---|---|---|
| `Default`, `Info`, `Danger`, `Warning`, `Success` | нет | заливка из `bg`, индикатор из `border`, иконка из `icon`, текст из `text`; подгруппа совпадает с именем варианта |

### 1.2. Привязанные токены (сводка)

| группа | токены |
|---|---|
| `bg` | `color.bg.neutral.default`, `color.bg.brand.soft.default`, `color.bg.danger.default`, `color.bg.warning.default`, `color.bg.success.default` |
| `border` | `color.border.bold`, `color.border.info.soft`, `color.border.danger.soft`, `color.border.warning.soft`, `color.border.success.soft` (все как заливка индикатора) |
| `text` | `color.text.default` |
| `icon` | `color.icon.default`, `color.icon.info.default`, `color.icon.danger.default`, `color.icon.warning.default`, `color.icon.success.default` |
| типографика | `P/Medium` (Roboto Medium 14/20), `P/Regular` (Roboto Regular 14/20) |

### 1.3. Отклонения

| # | где | что отклоняется | как сделано в макете | статус |
|---|---|---|---|---|
| 1 | `Info`, заливка | остальные статусы берут `color.bg.{status}.default`; для info такой токен есть (`color.bg.info.default`), но взят бренд. Иконка и индикатор `Info` при этом из группы `info` | `color.bg.brand.soft.default` | **[открыто]** |
| 2 | индикатор, все варианты | цвет индикатора задан заливкой фрейма токеном из группы `border`, а не `bg` | заливка `color.border.*` | **[открыто]** |
| 3 | `Default`, индикатор | у статусов `soft`, у `Default` `bold`, хотя в `border` есть `color.border.soft` | `color.border.bold` | **[открыто]** |

## 2. Анатомия

| элемент | слой в Figma | обязательный | управляется свойством |
|---|---|---|---|
| Индикатор | `indicator` (4×110, заливка) | да | нет |
| Иконка | `icon-container` → `Icon / info-circle_24px` и др. (20×20) | нет, по умолчанию показана | `Icon` |
| Заголовок | `Заголовок` внутри `info-container` | нет, по умолчанию показан | `Title`, текст `✏️ Title` |
| Описание | текстовый слой внутри `info-container`, имя слоя равно тексту | да | `✏️ Description` |

Иконка по вариантам: `Default` и `Info` — `info-circle`, `Danger` — `alert-triangle`, `Warning` — `alert-circle`, `Success` — `circle-check`.

## 3. Свойства и варианты

| свойство | значения | по умолчанию | примечание |
|---|---|---|---|
| `Size` | `Medium` | `Medium` | в наборе только `Medium` |
| `Variant` | `Default`, `Info`, `Danger`, `Warning`, `Success` | `Default` | |
| `Icon` | boolean | `true` | |
| `Title` | boolean | `true` | |
| `✏️ Title` | строка | «Заголовок » | |
| `✏️ Description` | строка | «В этом описании находится дополнительная информация, которая поможет лучше понять текущую ситуацию.» | |

Допустимые сочетания: нарисованы 5 вариантов (`Size=Medium` × `Variant`), свойства `state` нет.

## 4. Метрики

| параметр | значение | токен |
|---|---|---|
| Раскладка | горизонтальная, отступы 12 / 12 / 12 / 16 (верх / право / низ / лево), зазор 12 | значение без токена |
| `info-container` | вертикальная, зазор 6 | значение без токена |
| Размер в макете | 396×110: высота = 12 + 20 + 6 + 60 + 12 при описании в три строки; ширина текста 336 | значение без токена |
| Индикатор | 4×110, у левого края (x=0), вне потока раскладки **[выведено]** по координатам | значение без токена |
| Скругление | 8, контент обрезается по контуру | значение без токена |
| Иконка | 20×20, контейнер 20×86 | значение без токена |
| Типографика | заголовок Roboto Medium 14/20, описание Roboto Regular 14/20 | `P/Medium`, `P/Regular` |

## 5. Токены по вариантам

Состояний нет. Рамки у корня нет.

| вариант | заливка | индикатор | иконка | заголовок | описание |
|---|---|---|---|---|---|
| `Default` | `color.bg.neutral.default` | `color.border.bold` | `color.icon.default` | `color.text.default` | `color.text.default` |
| `Info` | `color.bg.brand.soft.default` | `color.border.info.soft` | `color.icon.info.default` | `color.text.default` | `color.text.default` |
| `Danger` | `color.bg.danger.default` | `color.border.danger.soft` | `color.icon.danger.default` | `color.text.default` | `color.text.default` |
| `Warning` | `color.bg.warning.default` | `color.border.warning.soft` | `color.icon.warning.default` | `color.text.default` | `color.text.default` |
| `Success` | `color.bg.success.default` | `color.border.success.soft` | `color.icon.success.default` | `color.text.default` | `color.text.default` |

## 6. Правила переноса (для LLM)

1. **Родителя нет** [решение]. Каждый элемент берёт токен из своей группы по названию: заливка `bg.{status}.default`, индикатор `border.{status}.soft`, иконка `icon.{status}.default`. У `Default` без подгруппы: `bg.neutral.default`, `border.bold`, `icon.default`.
2. Текст всегда `color.text.default`, от варианта не зависит.
3. Состояний (hover, pressed, focus, disabled) у компонента нет.
4. Не выравнивать отклонения из 1.3 без решения автора.

## 7. Открытые вопросы

- **[открыто]** Отклонения 1–3 из раздела 1.3.
- **[открыто]** У корня заданы веса обводки (`Default`: 4 слева, остальные варианты: 1 со всех сторон), самих обводок нет; индикатор сделан отдельным фреймом.
- **[открыто]** Размеры: в наборе только `Size=Medium`.
