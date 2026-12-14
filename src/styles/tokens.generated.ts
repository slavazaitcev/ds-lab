// Файл сгенерирован scripts/build-tokens.mjs. Руками не править: npm run tokens.

export interface TokenInfo {
  /** Имя токена в Figma, например color.bg.brand.default */
  name: string;
  /** CSS-переменная, например --color-bg-brand-default */
  cssVar: string;
  description?: string;
}

export const semanticColorTokens: TokenInfo[] = [
  {
    "name": "color.bg.transparent",
    "cssVar": "--color-bg-transparent",
    "description": "Прозрачный фон для любого элемента"
  },
  {
    "name": "color.bg.constant-white",
    "cssVar": "--color-bg-constant-white",
    "description": "Всегда белый фон, не меняется при смене темы"
  },
  {
    "name": "color.bg.constant-black",
    "cssVar": "--color-bg-constant-black",
    "description": "Всегда тёмный фон, не меняется при смене темы"
  },
  {
    "name": "color.bg.surface.canvas",
    "cssVar": "--color-bg-surface-canvas",
    "description": "Основной фон интерфейса"
  },
  {
    "name": "color.bg.surface.overlay",
    "cssVar": "--color-bg-surface-overlay",
    "description": "Фон поверхностей, расположенных поверх интерфейса. Например, popover, дропдаун, тултип"
  },
  {
    "name": "color.bg.surface.sunken",
    "cssVar": "--color-bg-surface-sunken",
    "description": "Вспомогательный фон для группировки содержимого. Чаще используется внутри container"
  },
  {
    "name": "color.bg.surface.container.default",
    "cssVar": "--color-bg-surface-container-default",
    "description": "Основной фон контейнеров, которые группируют содержимое. Например, card, фон таблиц, контейнеры с кнопками и пр. содержимое"
  },
  {
    "name": "color.bg.surface.container.hover",
    "cssVar": "--color-bg-surface-container-hover",
    "description": "Hover для bg/surface/container/default"
  },
  {
    "name": "color.bg.surface.container.active",
    "cssVar": "--color-bg-surface-container-active",
    "description": "Active для bg/surface/container/default"
  },
  {
    "name": "color.bg.input.default",
    "cssVar": "--color-bg-input-default",
    "description": "Фон полей ввода (input, select, textarea)"
  },
  {
    "name": "color.bg.input.alternative",
    "cssVar": "--color-bg-input-alternative",
    "description": "Альтернативный фон полей ввода (input, select, textarea)"
  },
  {
    "name": "color.bg.brand.default",
    "cssVar": "--color-bg-brand-default",
    "description": "Основной акцентный фон"
  },
  {
    "name": "color.bg.brand.hover",
    "cssVar": "--color-bg-brand-hover",
    "description": "Hover для bg/brand/default"
  },
  {
    "name": "color.bg.brand.active",
    "cssVar": "--color-bg-brand-active",
    "description": "Active для bg/brand/default"
  },
  {
    "name": "color.bg.brand.softer.default",
    "cssVar": "--color-bg-brand-softer-default",
    "description": "Приглушённый акцентный фон для интерактивных элементов"
  },
  {
    "name": "color.bg.brand.softer.hover",
    "cssVar": "--color-bg-brand-softer-hover",
    "description": "Hover для bg/brand/softer/default"
  },
  {
    "name": "color.bg.brand.softer.active",
    "cssVar": "--color-bg-brand-softer-active",
    "description": "Active для bg/brand/softer/default"
  },
  {
    "name": "color.bg.brand.soft.default",
    "cssVar": "--color-bg-brand-soft-default",
    "description": "Мягкий акцентный фон для подсветки информации"
  },
  {
    "name": "color.bg.brand.soft.hover",
    "cssVar": "--color-bg-brand-soft-hover",
    "description": "Hover для bg/brand/soft/default"
  },
  {
    "name": "color.bg.brand.soft.active",
    "cssVar": "--color-bg-brand-soft-active",
    "description": "Active для bg/brand/soft/default"
  },
  {
    "name": "color.bg.brand.bold.default",
    "cssVar": "--color-bg-brand-bold-default",
    "description": "Контрастный акцентный фон"
  },
  {
    "name": "color.bg.brand.bold.hover",
    "cssVar": "--color-bg-brand-bold-hover",
    "description": "Hover для bg/brand/bold/default"
  },
  {
    "name": "color.bg.brand.bold.active",
    "cssVar": "--color-bg-brand-bold-active",
    "description": "Active для bg/brand/bold/default"
  },
  {
    "name": "color.bg.neutral.default",
    "cssVar": "--color-bg-neutral-default",
    "description": "Основной нейтральный фон. Подходит для интерактивных элементов и как самостоятельный фон"
  },
  {
    "name": "color.bg.neutral.hover",
    "cssVar": "--color-bg-neutral-hover",
    "description": "Hover для bg/neutral/default"
  },
  {
    "name": "color.bg.neutral.active",
    "cssVar": "--color-bg-neutral-active",
    "description": "Active для bg/neutral/default"
  },
  {
    "name": "color.bg.neutral.soft.default",
    "cssVar": "--color-bg-neutral-soft-default",
    "description": "Изначально прозрачный фон, подсвечивается при hover и active"
  },
  {
    "name": "color.bg.neutral.soft.hover",
    "cssVar": "--color-bg-neutral-soft-hover",
    "description": "Hover для bg/neutral/soft/default"
  },
  {
    "name": "color.bg.neutral.soft.active",
    "cssVar": "--color-bg-neutral-soft-active",
    "description": "Active для bg/neutral/soft/default"
  },
  {
    "name": "color.bg.neutral.bold.default",
    "cssVar": "--color-bg-neutral-bold-default",
    "description": "Нейтральный фон контрастнее default. Для элементов поверх bg/neutral/default"
  },
  {
    "name": "color.bg.neutral.bold.hover",
    "cssVar": "--color-bg-neutral-bold-hover",
    "description": "Hover для bg/neutral/bold/default"
  },
  {
    "name": "color.bg.neutral.bold.active",
    "cssVar": "--color-bg-neutral-bold-active",
    "description": "Active для bg/neutral/bold/default"
  },
  {
    "name": "color.bg.neutral.bolder.default",
    "cssVar": "--color-bg-neutral-bolder-default",
    "description": "Нейтральный фон контрастнее bold"
  },
  {
    "name": "color.bg.neutral.bolder.hover",
    "cssVar": "--color-bg-neutral-bolder-hover",
    "description": "Hover для bg/neutral/bolder/default"
  },
  {
    "name": "color.bg.neutral.bolder.active",
    "cssVar": "--color-bg-neutral-bolder-active",
    "description": "Active для bg/neutral/bolder/default"
  },
  {
    "name": "color.bg.neutral.boldest.default",
    "cssVar": "--color-bg-neutral-boldest-default",
    "description": "Самый контрастный нейтральный фон"
  },
  {
    "name": "color.bg.neutral.boldest.hover",
    "cssVar": "--color-bg-neutral-boldest-hover",
    "description": "Hover для bg/neutral/boldest/default"
  },
  {
    "name": "color.bg.neutral.boldest.active",
    "cssVar": "--color-bg-neutral-boldest-active",
    "description": "Active для bg/neutral/boldest/default"
  },
  {
    "name": "color.bg.danger.default",
    "cssVar": "--color-bg-danger-default",
    "description": "Светлый фон состояния danger/error"
  },
  {
    "name": "color.bg.danger.hover",
    "cssVar": "--color-bg-danger-hover",
    "description": "Hover для bg/danger/default"
  },
  {
    "name": "color.bg.danger.active",
    "cssVar": "--color-bg-danger-active",
    "description": "Active для bg/danger/default"
  },
  {
    "name": "color.bg.danger.bold.default",
    "cssVar": "--color-bg-danger-bold-default",
    "description": "Контрастный фон состояния danger/error"
  },
  {
    "name": "color.bg.danger.bold.hover",
    "cssVar": "--color-bg-danger-bold-hover",
    "description": "Hover для bg/danger/bold/default"
  },
  {
    "name": "color.bg.danger.bold.active",
    "cssVar": "--color-bg-danger-bold-active",
    "description": "Active для bg/danger/bold/default"
  },
  {
    "name": "color.bg.warning.default",
    "cssVar": "--color-bg-warning-default",
    "description": "Светлый фон состояния warning"
  },
  {
    "name": "color.bg.warning.hover",
    "cssVar": "--color-bg-warning-hover",
    "description": "Hover для bg/warning/default"
  },
  {
    "name": "color.bg.warning.active",
    "cssVar": "--color-bg-warning-active",
    "description": "Active для bg/warning/default"
  },
  {
    "name": "color.bg.warning.bold.default",
    "cssVar": "--color-bg-warning-bold-default",
    "description": "Контрастный фон состояния warning"
  },
  {
    "name": "color.bg.warning.bold.hover",
    "cssVar": "--color-bg-warning-bold-hover",
    "description": "Hover для bg/warning/bold/default"
  },
  {
    "name": "color.bg.warning.bold.active",
    "cssVar": "--color-bg-warning-bold-active",
    "description": "Active для bg/warning/bold/default"
  },
  {
    "name": "color.bg.success.default",
    "cssVar": "--color-bg-success-default",
    "description": "Светлый фон состояния success"
  },
  {
    "name": "color.bg.success.hover",
    "cssVar": "--color-bg-success-hover",
    "description": "Hover для bg/success/default"
  },
  {
    "name": "color.bg.success.active",
    "cssVar": "--color-bg-success-active",
    "description": "Active для bg/success/default"
  },
  {
    "name": "color.bg.success.bold.default",
    "cssVar": "--color-bg-success-bold-default",
    "description": "Контрастный фон состояния success"
  },
  {
    "name": "color.bg.success.bold.hover",
    "cssVar": "--color-bg-success-bold-hover",
    "description": "Hover для bg/success/bold/default"
  },
  {
    "name": "color.bg.success.bold.active",
    "cssVar": "--color-bg-success-bold-active",
    "description": "Active для bg/success/bold/default"
  },
  {
    "name": "color.bg.info.default",
    "cssVar": "--color-bg-info-default",
    "description": "Светлый фон информационного состояния или процесса в стадии выполнения"
  },
  {
    "name": "color.bg.info.hover",
    "cssVar": "--color-bg-info-hover",
    "description": "Hover для bg/info/default"
  },
  {
    "name": "color.bg.info.active",
    "cssVar": "--color-bg-info-active",
    "description": "Active для bg/info/default"
  },
  {
    "name": "color.bg.accent.blue.default",
    "cssVar": "--color-bg-accent-blue-default",
    "description": "Светло-голубой фон без смысловой нагрузки. Пара: text/accent/blue"
  },
  {
    "name": "color.bg.accent.blue.hover",
    "cssVar": "--color-bg-accent-blue-hover",
    "description": "Hover для bg/accent/blue/default"
  },
  {
    "name": "color.bg.accent.blue.active",
    "cssVar": "--color-bg-accent-blue-active",
    "description": "Active для bg/accent/blue/default"
  },
  {
    "name": "color.bg.accent.blue.bold.default",
    "cssVar": "--color-bg-accent-blue-bold-default",
    "description": "Тёмно-синий фон без смысловой нагрузки. Пара: text/constant-white"
  },
  {
    "name": "color.bg.accent.blue.bold.hover",
    "cssVar": "--color-bg-accent-blue-bold-hover",
    "description": "Hover для bg/accent/blue/bold/default"
  },
  {
    "name": "color.bg.accent.blue.bold.active",
    "cssVar": "--color-bg-accent-blue-bold-active",
    "description": "Active для bg/accent/blue/bold/default"
  },
  {
    "name": "color.bg.accent.red.default",
    "cssVar": "--color-bg-accent-red-default",
    "description": "Светло-красный фон без смысловой нагрузки. Пара: text/accent/red"
  },
  {
    "name": "color.bg.accent.red.hover",
    "cssVar": "--color-bg-accent-red-hover",
    "description": "Hover для bg/accent/red/default"
  },
  {
    "name": "color.bg.accent.red.active",
    "cssVar": "--color-bg-accent-red-active",
    "description": "Active для bg/accent/red/default"
  },
  {
    "name": "color.bg.accent.red.bold.default",
    "cssVar": "--color-bg-accent-red-bold-default",
    "description": "Тёмно-красный фон без смысловой нагрузки. Пара: text/constant-white"
  },
  {
    "name": "color.bg.accent.red.bold.hover",
    "cssVar": "--color-bg-accent-red-bold-hover",
    "description": "Hover для bg/accent/red/bold/default"
  },
  {
    "name": "color.bg.accent.red.bold.active",
    "cssVar": "--color-bg-accent-red-bold-active",
    "description": "Active для bg/accent/red/bold/default"
  },
  {
    "name": "color.bg.accent.yellow.default",
    "cssVar": "--color-bg-accent-yellow-default",
    "description": "Светло-жёлтый фон без смысловой нагрузки. Пара: text/accent/yellow"
  },
  {
    "name": "color.bg.accent.yellow.hover",
    "cssVar": "--color-bg-accent-yellow-hover",
    "description": "Hover для bg/accent/yellow/default"
  },
  {
    "name": "color.bg.accent.yellow.active",
    "cssVar": "--color-bg-accent-yellow-active",
    "description": "Active для bg/accent/yellow/default"
  },
  {
    "name": "color.bg.accent.yellow.bold.default",
    "cssVar": "--color-bg-accent-yellow-bold-default",
    "description": "Тёмно-жёлтый фон без смысловой нагрузки. Пара: text/warning/constant/default"
  },
  {
    "name": "color.bg.accent.yellow.bold.hover",
    "cssVar": "--color-bg-accent-yellow-bold-hover",
    "description": "Hover для bg/accent/yellow/bold/default"
  },
  {
    "name": "color.bg.accent.yellow.bold.active",
    "cssVar": "--color-bg-accent-yellow-bold-active",
    "description": "Active для bg/accent/yellow/bold/default"
  },
  {
    "name": "color.bg.accent.green.default",
    "cssVar": "--color-bg-accent-green-default",
    "description": "Светло-зелёный фон без смысловой нагрузки. Пара: text/accent/green"
  },
  {
    "name": "color.bg.accent.green.hover",
    "cssVar": "--color-bg-accent-green-hover",
    "description": "Hover для bg/accent/green/default"
  },
  {
    "name": "color.bg.accent.green.active",
    "cssVar": "--color-bg-accent-green-active",
    "description": "Active для bg/accent/green/default"
  },
  {
    "name": "color.bg.accent.green.bold.default",
    "cssVar": "--color-bg-accent-green-bold-default",
    "description": "Тёмно-зелёный фон без смысловой нагрузки. Пара: text/constant-white"
  },
  {
    "name": "color.bg.accent.green.bold.hover",
    "cssVar": "--color-bg-accent-green-bold-hover",
    "description": "Hover для bg/accent/green/bold/default"
  },
  {
    "name": "color.bg.accent.green.bold.active",
    "cssVar": "--color-bg-accent-green-bold-active",
    "description": "Active для bg/accent/green/bold/default"
  },
  {
    "name": "color.bg.accent.purple.default",
    "cssVar": "--color-bg-accent-purple-default",
    "description": "Светло-фиолетовый фон без смысловой нагрузки. Пара: text/accent/purple"
  },
  {
    "name": "color.bg.accent.purple.hover",
    "cssVar": "--color-bg-accent-purple-hover",
    "description": "Hover для bg/accent/purple/default"
  },
  {
    "name": "color.bg.accent.purple.active",
    "cssVar": "--color-bg-accent-purple-active",
    "description": "Active для bg/accent/purple/default"
  },
  {
    "name": "color.bg.accent.purple.bold.default",
    "cssVar": "--color-bg-accent-purple-bold-default",
    "description": "Тёмно-фиолетовый фон без смысловой нагрузки. Пара: text/constant-white"
  },
  {
    "name": "color.bg.accent.purple.bold.hover",
    "cssVar": "--color-bg-accent-purple-bold-hover",
    "description": "Hover для bg/accent/purple/bold/default"
  },
  {
    "name": "color.bg.accent.purple.bold.active",
    "cssVar": "--color-bg-accent-purple-bold-active",
    "description": "Active для bg/accent/purple/bold/default"
  },
  {
    "name": "color.border.soft",
    "cssVar": "--color-border-soft",
    "description": "Слабая обводка. Подходит для разделителей внутри небольших элементов"
  },
  {
    "name": "color.border.default",
    "cssVar": "--color-border-default",
    "description": "Обводка элемента по умолчанию. Подходит для разделителей крупных блоков"
  },
  {
    "name": "color.border.bold",
    "cssVar": "--color-border-bold",
    "description": "Усиленная обводка, контрастнее default"
  },
  {
    "name": "color.border.bolder",
    "cssVar": "--color-border-bolder",
    "description": "Самая контрастная нейтральная обводка"
  },
  {
    "name": "color.border.inverse",
    "cssVar": "--color-border-inverse",
    "description": "Обводка на контрастных заливках. В тёмной теме инвертируется"
  },
  {
    "name": "color.border.constant-white",
    "cssVar": "--color-border-constant-white",
    "description": "Всегда белая обводка, не меняется при смене темы"
  },
  {
    "name": "color.border.transparent",
    "cssVar": "--color-border-transparent",
    "description": "Прозрачная обводка для элементов, у которых обводка появляется в состояниях hover и active"
  },
  {
    "name": "color.border.input.default",
    "cssVar": "--color-border-input-default",
    "description": "Обводка полей ввода (input, select, textarea)"
  },
  {
    "name": "color.border.input.alternative",
    "cssVar": "--color-border-input-alternative",
    "description": "Альтернативная обводка полей ввода (input, select, textarea)"
  },
  {
    "name": "color.border.brand.softer",
    "cssVar": "--color-border-brand-softer",
    "description": "Самая слабая обводка бренда. Дополняет bg/brand/soft и bg/brand/softer"
  },
  {
    "name": "color.border.brand.soft",
    "cssVar": "--color-border-brand-soft",
    "description": "Приглушённая обводка бренда"
  },
  {
    "name": "color.border.brand.default",
    "cssVar": "--color-border-brand-default",
    "description": "Самая контрастная обводка бренда"
  },
  {
    "name": "color.border.danger.soft",
    "cssVar": "--color-border-danger-soft",
    "description": "Светлая обводка состояния danger/error"
  },
  {
    "name": "color.border.danger.default",
    "cssVar": "--color-border-danger-default",
    "description": "Контрастная обводка состояния danger/error"
  },
  {
    "name": "color.border.warning.soft",
    "cssVar": "--color-border-warning-soft",
    "description": "Светлая обводка состояния warning"
  },
  {
    "name": "color.border.warning.default",
    "cssVar": "--color-border-warning-default",
    "description": "Контрастная обводка состояния warning"
  },
  {
    "name": "color.border.success.soft",
    "cssVar": "--color-border-success-soft",
    "description": "Светлая обводка состояния success"
  },
  {
    "name": "color.border.success.default",
    "cssVar": "--color-border-success-default",
    "description": "Контрастная обводка состояния success"
  },
  {
    "name": "color.border.info.soft",
    "cssVar": "--color-border-info-soft",
    "description": "Светлая обводка информационного состояния"
  },
  {
    "name": "color.border.info.default",
    "cssVar": "--color-border-info-default",
    "description": "Контрастная обводка информационного состояния"
  },
  {
    "name": "color.border.accent.blue.soft",
    "cssVar": "--color-border-accent-blue-soft",
    "description": "Слабая обводка синего акцента без смысловой нагрузки"
  },
  {
    "name": "color.border.accent.blue.default",
    "cssVar": "--color-border-accent-blue-default",
    "description": "Контрастная обводка синего акцента без смысловой нагрузки"
  },
  {
    "name": "color.border.accent.red.soft",
    "cssVar": "--color-border-accent-red-soft",
    "description": "Слабая обводка красного акцента без смысловой нагрузки"
  },
  {
    "name": "color.border.accent.red.default",
    "cssVar": "--color-border-accent-red-default",
    "description": "Контрастная обводка красного акцента без смысловой нагрузки"
  },
  {
    "name": "color.border.accent.yellow.soft",
    "cssVar": "--color-border-accent-yellow-soft",
    "description": "Слабая обводка жёлтого акцента без смысловой нагрузки"
  },
  {
    "name": "color.border.accent.yellow.default",
    "cssVar": "--color-border-accent-yellow-default",
    "description": "Контрастная обводка жёлтого акцента без смысловой нагрузки"
  },
  {
    "name": "color.border.accent.green.soft",
    "cssVar": "--color-border-accent-green-soft",
    "description": "Слабая обводка зелёного акцента без смысловой нагрузки"
  },
  {
    "name": "color.border.accent.green.default",
    "cssVar": "--color-border-accent-green-default",
    "description": "Контрастная обводка зелёного акцента без смысловой нагрузки"
  },
  {
    "name": "color.border.accent.purple.soft",
    "cssVar": "--color-border-accent-purple-soft",
    "description": "Слабая обводка фиолетового акцента без смысловой нагрузки"
  },
  {
    "name": "color.border.accent.purple.default",
    "cssVar": "--color-border-accent-purple-default",
    "description": "Контрастная обводка фиолетового акцента без смысловой нагрузки"
  },
  {
    "name": "color.text.softest",
    "cssVar": "--color-text-softest",
    "description": "Самый слабый по контрасту текст. Подходит для плейсхолдеров в активном состоянии, когда текст начинает набираться и незначительных пояснений. Не для важной информации"
  },
  {
    "name": "color.text.softer",
    "cssVar": "--color-text-softer",
    "description": "Используется как третичный текст для плейсхолдеров, helper текстов под инпутами, мета-даты, также может быть использован в качестве дополнительного описания под заголовком на белом фоне"
  },
  {
    "name": "color.text.soft",
    "cssVar": "--color-text-soft",
    "description": "Используется как второстепенный текст, например в лейблах инпутов, в заголовках таблиц, для вспомогательного текста толщиной regular "
  },
  {
    "name": "color.text.default",
    "cssVar": "--color-text-default",
    "description": "Основной цвет текста в интерфейсе, в том числе заголовков"
  },
  {
    "name": "color.text.inverse",
    "cssVar": "--color-text-inverse",
    "description": "Текст на контрастных заливках. В тёмной теме инвертируется"
  },
  {
    "name": "color.text.constant-white",
    "cssVar": "--color-text-constant-white",
    "description": "Всегда белый текст, не меняется при смене темы"
  },
  {
    "name": "color.text.constant-black",
    "cssVar": "--color-text-constant-black",
    "description": "Всегда тёмный текст, не меняется при смене темы"
  },
  {
    "name": "color.text.brand.default",
    "cssVar": "--color-text-brand-default",
    "description": "Текст бренд-цвета"
  },
  {
    "name": "color.text.brand.hover",
    "cssVar": "--color-text-brand-hover",
    "description": "Hover для text/brand/default"
  },
  {
    "name": "color.text.brand.active",
    "cssVar": "--color-text-brand-active",
    "description": "Active для text/brand/default"
  },
  {
    "name": "color.text.brand.constant.default",
    "cssVar": "--color-text-brand-constant-default",
    "description": "Текст бренд-цвета, не меняется при смене темы. Для светлого фона"
  },
  {
    "name": "color.text.danger.default",
    "cssVar": "--color-text-danger-default",
    "description": "Текст состояния danger/error"
  },
  {
    "name": "color.text.danger.hover",
    "cssVar": "--color-text-danger-hover",
    "description": "Hover для text/danger/default"
  },
  {
    "name": "color.text.danger.active",
    "cssVar": "--color-text-danger-active",
    "description": "Active для text/danger/default"
  },
  {
    "name": "color.text.danger.constant.default",
    "cssVar": "--color-text-danger-constant-default",
    "description": "Текст состояния danger/error, не меняется при смене темы. Для светлого фона"
  },
  {
    "name": "color.text.warning.default",
    "cssVar": "--color-text-warning-default",
    "description": "Текст состояния warning"
  },
  {
    "name": "color.text.warning.hover",
    "cssVar": "--color-text-warning-hover",
    "description": "Hover для text/warning/default"
  },
  {
    "name": "color.text.warning.active",
    "cssVar": "--color-text-warning-active",
    "description": "Active для text/warning/default"
  },
  {
    "name": "color.text.warning.constant.default",
    "cssVar": "--color-text-warning-constant-default",
    "description": "Текст состояния warning, не меняется при смене темы. Для светлого желтого цвета"
  },
  {
    "name": "color.text.success.default",
    "cssVar": "--color-text-success-default",
    "description": "Текст состояния success"
  },
  {
    "name": "color.text.success.hover",
    "cssVar": "--color-text-success-hover",
    "description": "Hover для text/success/default"
  },
  {
    "name": "color.text.success.active",
    "cssVar": "--color-text-success-active",
    "description": "Active для text/success/default"
  },
  {
    "name": "color.text.success.constant.default",
    "cssVar": "--color-text-success-constant-default",
    "description": "Текст состояния success, не меняется при смене темы. Для светлого фона"
  },
  {
    "name": "color.text.info.default",
    "cssVar": "--color-text-info-default",
    "description": "Текст информационного состояния"
  },
  {
    "name": "color.text.info.hover",
    "cssVar": "--color-text-info-hover",
    "description": "Hover для text/info/default"
  },
  {
    "name": "color.text.info.active",
    "cssVar": "--color-text-info-active",
    "description": "Active для text/info/default"
  },
  {
    "name": "color.text.code.default",
    "cssVar": "--color-text-code-default",
    "description": "Текст в стиле кода"
  },
  {
    "name": "color.text.accent.blue",
    "cssVar": "--color-text-accent-blue",
    "description": "Текст синего акцента без смысловой нагрузки. Пара: bg/accent/blue/default"
  },
  {
    "name": "color.text.accent.red",
    "cssVar": "--color-text-accent-red",
    "description": "Текст красного акцента без смысловой нагрузки. Пара: bg/accent/red/default"
  },
  {
    "name": "color.text.accent.yellow",
    "cssVar": "--color-text-accent-yellow",
    "description": "Текст жёлтого акцента без смысловой нагрузки. Пара: bg/accent/yellow/default"
  },
  {
    "name": "color.text.accent.green",
    "cssVar": "--color-text-accent-green",
    "description": "Текст зелёного акцента без смысловой нагрузки. Пара: bg/accent/green/default"
  },
  {
    "name": "color.text.accent.purple",
    "cssVar": "--color-text-accent-purple",
    "description": "Текст фиолетового акцента без смысловой нагрузки. Пара: bg/accent/purple/default"
  },
  {
    "name": "color.icon.default",
    "cssVar": "--color-icon-default",
    "description": "Цвет иконок по умолчанию"
  },
  {
    "name": "color.icon.hover",
    "cssVar": "--color-icon-hover",
    "description": "Hover для icon/default"
  },
  {
    "name": "color.icon.active",
    "cssVar": "--color-icon-active",
    "description": "Active для icon/default"
  },
  {
    "name": "color.icon.inverse",
    "cssVar": "--color-icon-inverse",
    "description": "Иконка на контрастных заливках. В тёмной теме инвертируется"
  },
  {
    "name": "color.icon.constant-white",
    "cssVar": "--color-icon-constant-white",
    "description": "Всегда белая иконка, не меняется при смене темы"
  },
  {
    "name": "color.icon.bold.default",
    "cssVar": "--color-icon-bold-default",
    "description": "Иконка контрастнее icon/default"
  },
  {
    "name": "color.icon.brand.default",
    "cssVar": "--color-icon-brand-default",
    "description": "Иконка бренд-цвета"
  },
  {
    "name": "color.icon.brand.hover",
    "cssVar": "--color-icon-brand-hover",
    "description": "Hover для icon/brand/default"
  },
  {
    "name": "color.icon.brand.active",
    "cssVar": "--color-icon-brand-active",
    "description": "Active для icon/brand/default"
  },
  {
    "name": "color.icon.danger.default",
    "cssVar": "--color-icon-danger-default",
    "description": "Иконка состояния danger/error"
  },
  {
    "name": "color.icon.danger.hover",
    "cssVar": "--color-icon-danger-hover",
    "description": "Hover для icon/danger/default"
  },
  {
    "name": "color.icon.danger.active",
    "cssVar": "--color-icon-danger-active",
    "description": "Active для icon/danger/default"
  },
  {
    "name": "color.icon.warning.default",
    "cssVar": "--color-icon-warning-default",
    "description": "Иконка состояния warning"
  },
  {
    "name": "color.icon.warning.hover",
    "cssVar": "--color-icon-warning-hover",
    "description": "Hover для icon/warning/default"
  },
  {
    "name": "color.icon.warning.active",
    "cssVar": "--color-icon-warning-active",
    "description": "Active для icon/warning/default"
  },
  {
    "name": "color.icon.success.default",
    "cssVar": "--color-icon-success-default",
    "description": "Иконка состояния success"
  },
  {
    "name": "color.icon.success.hover",
    "cssVar": "--color-icon-success-hover",
    "description": "Hover для icon/success/default"
  },
  {
    "name": "color.icon.success.active",
    "cssVar": "--color-icon-success-active",
    "description": "Active для icon/success/default"
  },
  {
    "name": "color.icon.info.default",
    "cssVar": "--color-icon-info-default",
    "description": "Иконка информационного состояния"
  },
  {
    "name": "color.icon.info.hover",
    "cssVar": "--color-icon-info-hover",
    "description": "Hover для icon/info/default"
  },
  {
    "name": "color.icon.info.active",
    "cssVar": "--color-icon-info-active",
    "description": "Active для icon/info/default"
  },
  {
    "name": "color.icon.accent.blue",
    "cssVar": "--color-icon-accent-blue",
    "description": "Иконка синего акцента без смысловой нагрузки"
  },
  {
    "name": "color.icon.accent.red",
    "cssVar": "--color-icon-accent-red",
    "description": "Иконка красного акцента без смысловой нагрузки"
  },
  {
    "name": "color.icon.accent.yellow",
    "cssVar": "--color-icon-accent-yellow",
    "description": "Иконка жёлтого акцента без смысловой нагрузки"
  },
  {
    "name": "color.icon.accent.green",
    "cssVar": "--color-icon-accent-green",
    "description": "Иконка зелёного акцента без смысловой нагрузки"
  },
  {
    "name": "color.icon.accent.purple",
    "cssVar": "--color-icon-accent-purple",
    "description": "Иконка фиолетового акцента без смысловой нагрузки"
  },
  {
    "name": "color.overlay.default",
    "cssVar": "--color-overlay-default",
    "description": "Экранное перекрытие под модальными диалоговыми окнами"
  },
  {
    "name": "color.overlay.bold",
    "cssVar": "--color-overlay-bold",
    "description": "Экранное перекрытие с более сильным приглушением фона. Применяется в lightbox"
  },
  {
    "name": "color.hover.default",
    "cssVar": "--color-hover-default",
    "description": "Hover по умолчанию для компонентов без собственной шкалы состояний"
  },
  {
    "name": "color.shadow.default",
    "cssVar": "--color-shadow-default",
    "description": "Цвет для эффекта тени"
  },
  {
    "name": "color.gradient.soft",
    "cssVar": "--color-gradient-soft",
    "description": "Цвет для градиента со слабым затемнением. Применяется в lightbox"
  },
  {
    "name": "color.gradient.bold",
    "cssVar": "--color-gradient-bold",
    "description": "Цвет для градиента с сильным затемнением. Применяется в lightbox"
  }
];

export const primitiveColorGroups: Record<string, { name: string; cssVar: string }[]> = {
  "white": [
    {
      "name": "white-100",
      "cssVar": "--primitive-white-100"
    }
  ],
  "opacity": [
    {
      "name": "opacity-50",
      "cssVar": "--primitive-opacity-50"
    },
    {
      "name": "opacity-0",
      "cssVar": "--primitive-opacity-0"
    }
  ],
  "gray": [
    {
      "name": "gray-10",
      "cssVar": "--primitive-gray-10"
    },
    {
      "name": "gray-20",
      "cssVar": "--primitive-gray-20"
    },
    {
      "name": "gray-30",
      "cssVar": "--primitive-gray-30"
    },
    {
      "name": "gray-40",
      "cssVar": "--primitive-gray-40"
    },
    {
      "name": "gray-50",
      "cssVar": "--primitive-gray-50"
    },
    {
      "name": "gray-60",
      "cssVar": "--primitive-gray-60"
    },
    {
      "name": "gray-70",
      "cssVar": "--primitive-gray-70"
    },
    {
      "name": "gray-80",
      "cssVar": "--primitive-gray-80"
    },
    {
      "name": "gray-90",
      "cssVar": "--primitive-gray-90"
    },
    {
      "name": "gray-100",
      "cssVar": "--primitive-gray-100"
    },
    {
      "name": "gray-110",
      "cssVar": "--primitive-gray-110"
    },
    {
      "name": "gray-120",
      "cssVar": "--primitive-gray-120"
    },
    {
      "name": "gray-130",
      "cssVar": "--primitive-gray-130"
    },
    {
      "name": "gray-140",
      "cssVar": "--primitive-gray-140"
    },
    {
      "name": "gray-150",
      "cssVar": "--primitive-gray-150"
    }
  ],
  "gray-alpha": [
    {
      "name": "gray-alpha-10",
      "cssVar": "--primitive-gray-alpha-10"
    },
    {
      "name": "gray-alpha-20",
      "cssVar": "--primitive-gray-alpha-20"
    },
    {
      "name": "gray-alpha-30",
      "cssVar": "--primitive-gray-alpha-30"
    },
    {
      "name": "gray-alpha-40",
      "cssVar": "--primitive-gray-alpha-40"
    },
    {
      "name": "gray-alpha-50",
      "cssVar": "--primitive-gray-alpha-50"
    },
    {
      "name": "gray-alpha-60",
      "cssVar": "--primitive-gray-alpha-60"
    },
    {
      "name": "gray-alpha-70",
      "cssVar": "--primitive-gray-alpha-70"
    },
    {
      "name": "gray-alpha-80",
      "cssVar": "--primitive-gray-alpha-80"
    },
    {
      "name": "gray-alpha-90",
      "cssVar": "--primitive-gray-alpha-90"
    },
    {
      "name": "gray-alpha-100",
      "cssVar": "--primitive-gray-alpha-100"
    },
    {
      "name": "gray-alpha-110",
      "cssVar": "--primitive-gray-alpha-110"
    },
    {
      "name": "gray-alpha-120",
      "cssVar": "--primitive-gray-alpha-120"
    },
    {
      "name": "gray-alpha-130",
      "cssVar": "--primitive-gray-alpha-130"
    },
    {
      "name": "gray-alpha-140",
      "cssVar": "--primitive-gray-alpha-140"
    },
    {
      "name": "gray-alpha-150",
      "cssVar": "--primitive-gray-alpha-150"
    }
  ],
  "blue": [
    {
      "name": "blue-10",
      "cssVar": "--primitive-blue-10"
    },
    {
      "name": "blue-20",
      "cssVar": "--primitive-blue-20"
    },
    {
      "name": "blue-30",
      "cssVar": "--primitive-blue-30"
    },
    {
      "name": "blue-40",
      "cssVar": "--primitive-blue-40"
    },
    {
      "name": "blue-50",
      "cssVar": "--primitive-blue-50"
    },
    {
      "name": "blue-60",
      "cssVar": "--primitive-blue-60"
    },
    {
      "name": "blue-70",
      "cssVar": "--primitive-blue-70"
    },
    {
      "name": "blue-80",
      "cssVar": "--primitive-blue-80"
    },
    {
      "name": "blue-90",
      "cssVar": "--primitive-blue-90"
    },
    {
      "name": "blue-100",
      "cssVar": "--primitive-blue-100"
    },
    {
      "name": "blue-110",
      "cssVar": "--primitive-blue-110"
    },
    {
      "name": "blue-120",
      "cssVar": "--primitive-blue-120"
    },
    {
      "name": "blue-130",
      "cssVar": "--primitive-blue-130"
    },
    {
      "name": "blue-140",
      "cssVar": "--primitive-blue-140"
    },
    {
      "name": "blue-150",
      "cssVar": "--primitive-blue-150"
    }
  ],
  "blue-alpha": [
    {
      "name": "blue-alpha-10",
      "cssVar": "--primitive-blue-alpha-10"
    },
    {
      "name": "blue-alpha-20",
      "cssVar": "--primitive-blue-alpha-20"
    },
    {
      "name": "blue-alpha-30",
      "cssVar": "--primitive-blue-alpha-30"
    },
    {
      "name": "blue-alpha-40",
      "cssVar": "--primitive-blue-alpha-40"
    },
    {
      "name": "blue-alpha-50",
      "cssVar": "--primitive-blue-alpha-50"
    },
    {
      "name": "blue-alpha-60",
      "cssVar": "--primitive-blue-alpha-60"
    },
    {
      "name": "blue-alpha-70",
      "cssVar": "--primitive-blue-alpha-70"
    },
    {
      "name": "blue-alpha-80",
      "cssVar": "--primitive-blue-alpha-80"
    },
    {
      "name": "blue-alpha-90",
      "cssVar": "--primitive-blue-alpha-90"
    },
    {
      "name": "blue-alpha-100",
      "cssVar": "--primitive-blue-alpha-100"
    },
    {
      "name": "blue-alpha-110",
      "cssVar": "--primitive-blue-alpha-110"
    },
    {
      "name": "blue-alpha-120",
      "cssVar": "--primitive-blue-alpha-120"
    },
    {
      "name": "blue-alpha-130",
      "cssVar": "--primitive-blue-alpha-130"
    },
    {
      "name": "blue-alpha-140",
      "cssVar": "--primitive-blue-alpha-140"
    },
    {
      "name": "blue-alpha-150",
      "cssVar": "--primitive-blue-alpha-150"
    }
  ],
  "red": [
    {
      "name": "red-10",
      "cssVar": "--primitive-red-10"
    },
    {
      "name": "red-20",
      "cssVar": "--primitive-red-20"
    },
    {
      "name": "red-30",
      "cssVar": "--primitive-red-30"
    },
    {
      "name": "red-40",
      "cssVar": "--primitive-red-40"
    },
    {
      "name": "red-50",
      "cssVar": "--primitive-red-50"
    },
    {
      "name": "red-60",
      "cssVar": "--primitive-red-60"
    },
    {
      "name": "red-70",
      "cssVar": "--primitive-red-70"
    },
    {
      "name": "red-80",
      "cssVar": "--primitive-red-80"
    },
    {
      "name": "red-90",
      "cssVar": "--primitive-red-90"
    },
    {
      "name": "red-100",
      "cssVar": "--primitive-red-100"
    },
    {
      "name": "red-110",
      "cssVar": "--primitive-red-110"
    },
    {
      "name": "red-120",
      "cssVar": "--primitive-red-120"
    },
    {
      "name": "red-130",
      "cssVar": "--primitive-red-130"
    },
    {
      "name": "red-140",
      "cssVar": "--primitive-red-140"
    },
    {
      "name": "red-150",
      "cssVar": "--primitive-red-150"
    }
  ],
  "red-alpha": [
    {
      "name": "red-alpha-10",
      "cssVar": "--primitive-red-alpha-10"
    },
    {
      "name": "red-alpha-20",
      "cssVar": "--primitive-red-alpha-20"
    },
    {
      "name": "red-alpha-30",
      "cssVar": "--primitive-red-alpha-30"
    },
    {
      "name": "red-alpha-40",
      "cssVar": "--primitive-red-alpha-40"
    },
    {
      "name": "red-alpha-50",
      "cssVar": "--primitive-red-alpha-50"
    },
    {
      "name": "red-alpha-60",
      "cssVar": "--primitive-red-alpha-60"
    },
    {
      "name": "red-alpha-70",
      "cssVar": "--primitive-red-alpha-70"
    },
    {
      "name": "red-alpha-80",
      "cssVar": "--primitive-red-alpha-80"
    },
    {
      "name": "red-alpha-90",
      "cssVar": "--primitive-red-alpha-90"
    },
    {
      "name": "red-alpha-100",
      "cssVar": "--primitive-red-alpha-100"
    },
    {
      "name": "red-alpha-110",
      "cssVar": "--primitive-red-alpha-110"
    },
    {
      "name": "red-alpha-120",
      "cssVar": "--primitive-red-alpha-120"
    },
    {
      "name": "red-alpha-130",
      "cssVar": "--primitive-red-alpha-130"
    },
    {
      "name": "red-alpha-140",
      "cssVar": "--primitive-red-alpha-140"
    },
    {
      "name": "red-alpha-150",
      "cssVar": "--primitive-red-alpha-150"
    }
  ],
  "green": [
    {
      "name": "green-10",
      "cssVar": "--primitive-green-10"
    },
    {
      "name": "green-20",
      "cssVar": "--primitive-green-20"
    },
    {
      "name": "green-30",
      "cssVar": "--primitive-green-30"
    },
    {
      "name": "green-40",
      "cssVar": "--primitive-green-40"
    },
    {
      "name": "green-50",
      "cssVar": "--primitive-green-50"
    },
    {
      "name": "green-60",
      "cssVar": "--primitive-green-60"
    },
    {
      "name": "green-70",
      "cssVar": "--primitive-green-70"
    },
    {
      "name": "green-80",
      "cssVar": "--primitive-green-80"
    },
    {
      "name": "green-90",
      "cssVar": "--primitive-green-90"
    },
    {
      "name": "green-100",
      "cssVar": "--primitive-green-100"
    },
    {
      "name": "green-110",
      "cssVar": "--primitive-green-110"
    },
    {
      "name": "green-120",
      "cssVar": "--primitive-green-120"
    },
    {
      "name": "green-130",
      "cssVar": "--primitive-green-130"
    },
    {
      "name": "green-140",
      "cssVar": "--primitive-green-140"
    },
    {
      "name": "green-150",
      "cssVar": "--primitive-green-150"
    }
  ],
  "green-alpha": [
    {
      "name": "green-alpha-10",
      "cssVar": "--primitive-green-alpha-10"
    },
    {
      "name": "green-alpha-20",
      "cssVar": "--primitive-green-alpha-20"
    },
    {
      "name": "green-alpha-30",
      "cssVar": "--primitive-green-alpha-30"
    },
    {
      "name": "green-alpha-40",
      "cssVar": "--primitive-green-alpha-40"
    },
    {
      "name": "green-alpha-50",
      "cssVar": "--primitive-green-alpha-50"
    },
    {
      "name": "green-alpha-60",
      "cssVar": "--primitive-green-alpha-60"
    },
    {
      "name": "green-alpha-70",
      "cssVar": "--primitive-green-alpha-70"
    },
    {
      "name": "green-alpha-80",
      "cssVar": "--primitive-green-alpha-80"
    },
    {
      "name": "green-alpha-90",
      "cssVar": "--primitive-green-alpha-90"
    },
    {
      "name": "green-alpha-100",
      "cssVar": "--primitive-green-alpha-100"
    },
    {
      "name": "green-alpha-110",
      "cssVar": "--primitive-green-alpha-110"
    },
    {
      "name": "green-alpha-120",
      "cssVar": "--primitive-green-alpha-120"
    },
    {
      "name": "green-alpha-130",
      "cssVar": "--primitive-green-alpha-130"
    },
    {
      "name": "green-alpha-140",
      "cssVar": "--primitive-green-alpha-140"
    },
    {
      "name": "green-alpha-150",
      "cssVar": "--primitive-green-alpha-150"
    }
  ],
  "yellow": [
    {
      "name": "yellow-10",
      "cssVar": "--primitive-yellow-10"
    },
    {
      "name": "yellow-20",
      "cssVar": "--primitive-yellow-20"
    },
    {
      "name": "yellow-30",
      "cssVar": "--primitive-yellow-30"
    },
    {
      "name": "yellow-40",
      "cssVar": "--primitive-yellow-40"
    },
    {
      "name": "yellow-50",
      "cssVar": "--primitive-yellow-50"
    },
    {
      "name": "yellow-60",
      "cssVar": "--primitive-yellow-60"
    },
    {
      "name": "yellow-70",
      "cssVar": "--primitive-yellow-70"
    },
    {
      "name": "yellow-80",
      "cssVar": "--primitive-yellow-80"
    },
    {
      "name": "yellow-90",
      "cssVar": "--primitive-yellow-90"
    },
    {
      "name": "yellow-100",
      "cssVar": "--primitive-yellow-100"
    },
    {
      "name": "yellow-110",
      "cssVar": "--primitive-yellow-110"
    },
    {
      "name": "yellow-120",
      "cssVar": "--primitive-yellow-120"
    },
    {
      "name": "yellow-130",
      "cssVar": "--primitive-yellow-130"
    },
    {
      "name": "yellow-140",
      "cssVar": "--primitive-yellow-140"
    },
    {
      "name": "yellow-150",
      "cssVar": "--primitive-yellow-150"
    }
  ],
  "yellow-alpha": [
    {
      "name": "yellow-alpha-10",
      "cssVar": "--primitive-yellow-alpha-10"
    },
    {
      "name": "yellow-alpha-20",
      "cssVar": "--primitive-yellow-alpha-20"
    },
    {
      "name": "yellow-alpha-30",
      "cssVar": "--primitive-yellow-alpha-30"
    },
    {
      "name": "yellow-alpha-40",
      "cssVar": "--primitive-yellow-alpha-40"
    },
    {
      "name": "yellow-alpha-50",
      "cssVar": "--primitive-yellow-alpha-50"
    },
    {
      "name": "yellow-alpha-60",
      "cssVar": "--primitive-yellow-alpha-60"
    },
    {
      "name": "yellow-alpha-70",
      "cssVar": "--primitive-yellow-alpha-70"
    },
    {
      "name": "yellow-alpha-80",
      "cssVar": "--primitive-yellow-alpha-80"
    },
    {
      "name": "yellow-alpha-90",
      "cssVar": "--primitive-yellow-alpha-90"
    },
    {
      "name": "yellow-alpha-100",
      "cssVar": "--primitive-yellow-alpha-100"
    },
    {
      "name": "yellow-alpha-110",
      "cssVar": "--primitive-yellow-alpha-110"
    },
    {
      "name": "yellow-alpha-120",
      "cssVar": "--primitive-yellow-alpha-120"
    },
    {
      "name": "yellow-alpha-130",
      "cssVar": "--primitive-yellow-alpha-130"
    },
    {
      "name": "yellow-alpha-140",
      "cssVar": "--primitive-yellow-alpha-140"
    },
    {
      "name": "yellow-alpha-150",
      "cssVar": "--primitive-yellow-alpha-150"
    }
  ],
  "purple": [
    {
      "name": "purple-10",
      "cssVar": "--primitive-purple-10"
    },
    {
      "name": "purple-20",
      "cssVar": "--primitive-purple-20"
    },
    {
      "name": "purple-30",
      "cssVar": "--primitive-purple-30"
    },
    {
      "name": "purple-40",
      "cssVar": "--primitive-purple-40"
    },
    {
      "name": "purple-50",
      "cssVar": "--primitive-purple-50"
    },
    {
      "name": "purple-60",
      "cssVar": "--primitive-purple-60"
    },
    {
      "name": "purple-70",
      "cssVar": "--primitive-purple-70"
    },
    {
      "name": "purple-80",
      "cssVar": "--primitive-purple-80"
    },
    {
      "name": "purple-90",
      "cssVar": "--primitive-purple-90"
    },
    {
      "name": "purple-100",
      "cssVar": "--primitive-purple-100"
    },
    {
      "name": "purple-110",
      "cssVar": "--primitive-purple-110"
    },
    {
      "name": "purple-120",
      "cssVar": "--primitive-purple-120"
    },
    {
      "name": "purple-130",
      "cssVar": "--primitive-purple-130"
    },
    {
      "name": "purple-140",
      "cssVar": "--primitive-purple-140"
    },
    {
      "name": "purple-150",
      "cssVar": "--primitive-purple-150"
    }
  ],
  "purple-alpha": [
    {
      "name": "purple-alpha-10",
      "cssVar": "--primitive-purple-alpha-10"
    },
    {
      "name": "purple-alpha-20",
      "cssVar": "--primitive-purple-alpha-20"
    },
    {
      "name": "purple-alpha-30",
      "cssVar": "--primitive-purple-alpha-30"
    },
    {
      "name": "purple-alpha-40",
      "cssVar": "--primitive-purple-alpha-40"
    },
    {
      "name": "purple-alpha-50",
      "cssVar": "--primitive-purple-alpha-50"
    },
    {
      "name": "purple-alpha-60",
      "cssVar": "--primitive-purple-alpha-60"
    },
    {
      "name": "purple-alpha-70",
      "cssVar": "--primitive-purple-alpha-70"
    },
    {
      "name": "purple-alpha-80",
      "cssVar": "--primitive-purple-alpha-80"
    },
    {
      "name": "purple-alpha-90",
      "cssVar": "--primitive-purple-alpha-90"
    },
    {
      "name": "purple-alpha-100",
      "cssVar": "--primitive-purple-alpha-100"
    },
    {
      "name": "purple-alpha-110",
      "cssVar": "--primitive-purple-alpha-110"
    },
    {
      "name": "purple-alpha-120",
      "cssVar": "--primitive-purple-alpha-120"
    },
    {
      "name": "purple-alpha-130",
      "cssVar": "--primitive-purple-alpha-130"
    },
    {
      "name": "purple-alpha-140",
      "cssVar": "--primitive-purple-alpha-140"
    },
    {
      "name": "purple-alpha-150",
      "cssVar": "--primitive-purple-alpha-150"
    }
  ],
  "pink": [
    {
      "name": "pink-100",
      "cssVar": "--primitive-pink-100"
    }
  ],
  "gray-dark": [
    {
      "name": "gray-dark-10",
      "cssVar": "--primitive-gray-dark-10"
    },
    {
      "name": "gray-dark-20",
      "cssVar": "--primitive-gray-dark-20"
    },
    {
      "name": "gray-dark-30",
      "cssVar": "--primitive-gray-dark-30"
    },
    {
      "name": "gray-dark-40",
      "cssVar": "--primitive-gray-dark-40"
    },
    {
      "name": "gray-dark-50",
      "cssVar": "--primitive-gray-dark-50"
    },
    {
      "name": "gray-dark-60",
      "cssVar": "--primitive-gray-dark-60"
    },
    {
      "name": "gray-dark-70",
      "cssVar": "--primitive-gray-dark-70"
    },
    {
      "name": "gray-dark-80",
      "cssVar": "--primitive-gray-dark-80"
    },
    {
      "name": "gray-dark-90",
      "cssVar": "--primitive-gray-dark-90"
    },
    {
      "name": "gray-dark-100",
      "cssVar": "--primitive-gray-dark-100"
    },
    {
      "name": "gray-dark-110",
      "cssVar": "--primitive-gray-dark-110"
    },
    {
      "name": "gray-dark-120",
      "cssVar": "--primitive-gray-dark-120"
    },
    {
      "name": "gray-dark-130",
      "cssVar": "--primitive-gray-dark-130"
    },
    {
      "name": "gray-dark-140",
      "cssVar": "--primitive-gray-dark-140"
    },
    {
      "name": "gray-dark-150",
      "cssVar": "--primitive-gray-dark-150"
    }
  ],
  "gray-dark-alpha": [
    {
      "name": "gray-dark-alpha-10",
      "cssVar": "--primitive-gray-dark-alpha-10"
    },
    {
      "name": "gray-dark-alpha-20",
      "cssVar": "--primitive-gray-dark-alpha-20"
    },
    {
      "name": "gray-dark-alpha-30",
      "cssVar": "--primitive-gray-dark-alpha-30"
    },
    {
      "name": "gray-dark-alpha-40",
      "cssVar": "--primitive-gray-dark-alpha-40"
    },
    {
      "name": "gray-dark-alpha-50",
      "cssVar": "--primitive-gray-dark-alpha-50"
    },
    {
      "name": "gray-dark-alpha-60",
      "cssVar": "--primitive-gray-dark-alpha-60"
    },
    {
      "name": "gray-dark-alpha-70",
      "cssVar": "--primitive-gray-dark-alpha-70"
    },
    {
      "name": "gray-dark-alpha-80",
      "cssVar": "--primitive-gray-dark-alpha-80"
    },
    {
      "name": "gray-dark-alpha-90",
      "cssVar": "--primitive-gray-dark-alpha-90"
    },
    {
      "name": "gray-dark-alpha-100",
      "cssVar": "--primitive-gray-dark-alpha-100"
    },
    {
      "name": "gray-dark-alpha-110",
      "cssVar": "--primitive-gray-dark-alpha-110"
    },
    {
      "name": "gray-dark-alpha-120",
      "cssVar": "--primitive-gray-dark-alpha-120"
    },
    {
      "name": "gray-dark-alpha-130",
      "cssVar": "--primitive-gray-dark-alpha-130"
    },
    {
      "name": "gray-dark-alpha-140",
      "cssVar": "--primitive-gray-dark-alpha-140"
    },
    {
      "name": "gray-dark-alpha-150",
      "cssVar": "--primitive-gray-dark-alpha-150"
    }
  ],
  "blue-dark": [
    {
      "name": "blue-dark-10",
      "cssVar": "--primitive-blue-dark-10"
    },
    {
      "name": "blue-dark-20",
      "cssVar": "--primitive-blue-dark-20"
    },
    {
      "name": "blue-dark-30",
      "cssVar": "--primitive-blue-dark-30"
    },
    {
      "name": "blue-dark-40",
      "cssVar": "--primitive-blue-dark-40"
    },
    {
      "name": "blue-dark-50",
      "cssVar": "--primitive-blue-dark-50"
    },
    {
      "name": "blue-dark-60",
      "cssVar": "--primitive-blue-dark-60"
    },
    {
      "name": "blue-dark-70",
      "cssVar": "--primitive-blue-dark-70"
    },
    {
      "name": "blue-dark-80",
      "cssVar": "--primitive-blue-dark-80"
    },
    {
      "name": "blue-dark-90",
      "cssVar": "--primitive-blue-dark-90"
    },
    {
      "name": "blue-dark-100",
      "cssVar": "--primitive-blue-dark-100"
    },
    {
      "name": "blue-dark-110",
      "cssVar": "--primitive-blue-dark-110"
    },
    {
      "name": "blue-dark-120",
      "cssVar": "--primitive-blue-dark-120"
    },
    {
      "name": "blue-dark-130",
      "cssVar": "--primitive-blue-dark-130"
    },
    {
      "name": "blue-dark-140",
      "cssVar": "--primitive-blue-dark-140"
    },
    {
      "name": "blue-dark-150",
      "cssVar": "--primitive-blue-dark-150"
    }
  ],
  "blue-dark-alpha": [
    {
      "name": "blue-dark-alpha-10",
      "cssVar": "--primitive-blue-dark-alpha-10"
    },
    {
      "name": "blue-dark-alpha-20",
      "cssVar": "--primitive-blue-dark-alpha-20"
    },
    {
      "name": "blue-dark-alpha-30",
      "cssVar": "--primitive-blue-dark-alpha-30"
    },
    {
      "name": "blue-dark-alpha-40",
      "cssVar": "--primitive-blue-dark-alpha-40"
    },
    {
      "name": "blue-dark-alpha-50",
      "cssVar": "--primitive-blue-dark-alpha-50"
    },
    {
      "name": "blue-dark-alpha-60",
      "cssVar": "--primitive-blue-dark-alpha-60"
    },
    {
      "name": "blue-dark-alpha-70",
      "cssVar": "--primitive-blue-dark-alpha-70"
    },
    {
      "name": "blue-dark-alpha-80",
      "cssVar": "--primitive-blue-dark-alpha-80"
    },
    {
      "name": "blue-dark-alpha-90",
      "cssVar": "--primitive-blue-dark-alpha-90"
    },
    {
      "name": "blue-dark-alpha-100",
      "cssVar": "--primitive-blue-dark-alpha-100"
    },
    {
      "name": "blue-dark-alpha-110",
      "cssVar": "--primitive-blue-dark-alpha-110"
    },
    {
      "name": "blue-dark-alpha-120",
      "cssVar": "--primitive-blue-dark-alpha-120"
    },
    {
      "name": "blue-dark-alpha-130",
      "cssVar": "--primitive-blue-dark-alpha-130"
    },
    {
      "name": "blue-dark-alpha-140",
      "cssVar": "--primitive-blue-dark-alpha-140"
    },
    {
      "name": "blue-dark-alpha-150",
      "cssVar": "--primitive-blue-dark-alpha-150"
    }
  ],
  "red-dark": [
    {
      "name": "red-dark-10",
      "cssVar": "--primitive-red-dark-10"
    },
    {
      "name": "red-dark-20",
      "cssVar": "--primitive-red-dark-20"
    },
    {
      "name": "red-dark-30",
      "cssVar": "--primitive-red-dark-30"
    },
    {
      "name": "red-dark-40",
      "cssVar": "--primitive-red-dark-40"
    },
    {
      "name": "red-dark-50",
      "cssVar": "--primitive-red-dark-50"
    },
    {
      "name": "red-dark-60",
      "cssVar": "--primitive-red-dark-60"
    },
    {
      "name": "red-dark-70",
      "cssVar": "--primitive-red-dark-70"
    },
    {
      "name": "red-dark-80",
      "cssVar": "--primitive-red-dark-80"
    },
    {
      "name": "red-dark-90",
      "cssVar": "--primitive-red-dark-90"
    },
    {
      "name": "red-dark-100",
      "cssVar": "--primitive-red-dark-100"
    },
    {
      "name": "red-dark-110",
      "cssVar": "--primitive-red-dark-110"
    },
    {
      "name": "red-dark-120",
      "cssVar": "--primitive-red-dark-120"
    },
    {
      "name": "red-dark-130",
      "cssVar": "--primitive-red-dark-130"
    },
    {
      "name": "red-dark-140",
      "cssVar": "--primitive-red-dark-140"
    },
    {
      "name": "red-dark-150",
      "cssVar": "--primitive-red-dark-150"
    }
  ],
  "red-dark-alpha": [
    {
      "name": "red-dark-alpha-10",
      "cssVar": "--primitive-red-dark-alpha-10"
    },
    {
      "name": "red-dark-alpha-20",
      "cssVar": "--primitive-red-dark-alpha-20"
    },
    {
      "name": "red-dark-alpha-30",
      "cssVar": "--primitive-red-dark-alpha-30"
    },
    {
      "name": "red-dark-alpha-40",
      "cssVar": "--primitive-red-dark-alpha-40"
    },
    {
      "name": "red-dark-alpha-50",
      "cssVar": "--primitive-red-dark-alpha-50"
    },
    {
      "name": "red-dark-alpha-60",
      "cssVar": "--primitive-red-dark-alpha-60"
    },
    {
      "name": "red-dark-alpha-70",
      "cssVar": "--primitive-red-dark-alpha-70"
    },
    {
      "name": "red-dark-alpha-80",
      "cssVar": "--primitive-red-dark-alpha-80"
    },
    {
      "name": "red-dark-alpha-90",
      "cssVar": "--primitive-red-dark-alpha-90"
    },
    {
      "name": "red-dark-alpha-100",
      "cssVar": "--primitive-red-dark-alpha-100"
    },
    {
      "name": "red-dark-alpha-110",
      "cssVar": "--primitive-red-dark-alpha-110"
    },
    {
      "name": "red-dark-alpha-120",
      "cssVar": "--primitive-red-dark-alpha-120"
    },
    {
      "name": "red-dark-alpha-130",
      "cssVar": "--primitive-red-dark-alpha-130"
    },
    {
      "name": "red-dark-alpha-140",
      "cssVar": "--primitive-red-dark-alpha-140"
    },
    {
      "name": "red-dark-alpha-150",
      "cssVar": "--primitive-red-dark-alpha-150"
    }
  ],
  "green-dark": [
    {
      "name": "green-dark-10",
      "cssVar": "--primitive-green-dark-10"
    },
    {
      "name": "green-dark-20",
      "cssVar": "--primitive-green-dark-20"
    },
    {
      "name": "green-dark-30",
      "cssVar": "--primitive-green-dark-30"
    },
    {
      "name": "green-dark-40",
      "cssVar": "--primitive-green-dark-40"
    },
    {
      "name": "green-dark-50",
      "cssVar": "--primitive-green-dark-50"
    },
    {
      "name": "green-dark-60",
      "cssVar": "--primitive-green-dark-60"
    },
    {
      "name": "green-dark-70",
      "cssVar": "--primitive-green-dark-70"
    },
    {
      "name": "green-dark-80",
      "cssVar": "--primitive-green-dark-80"
    },
    {
      "name": "green-dark-90",
      "cssVar": "--primitive-green-dark-90"
    },
    {
      "name": "green-dark-100",
      "cssVar": "--primitive-green-dark-100"
    },
    {
      "name": "green-dark-110",
      "cssVar": "--primitive-green-dark-110"
    },
    {
      "name": "green-dark-120",
      "cssVar": "--primitive-green-dark-120"
    },
    {
      "name": "green-dark-130",
      "cssVar": "--primitive-green-dark-130"
    },
    {
      "name": "green-dark-140",
      "cssVar": "--primitive-green-dark-140"
    },
    {
      "name": "green-dark-150",
      "cssVar": "--primitive-green-dark-150"
    }
  ],
  "green-dark-alpha": [
    {
      "name": "green-dark-alpha-10",
      "cssVar": "--primitive-green-dark-alpha-10"
    },
    {
      "name": "green-dark-alpha-20",
      "cssVar": "--primitive-green-dark-alpha-20"
    },
    {
      "name": "green-dark-alpha-30",
      "cssVar": "--primitive-green-dark-alpha-30"
    },
    {
      "name": "green-dark-alpha-40",
      "cssVar": "--primitive-green-dark-alpha-40"
    },
    {
      "name": "green-dark-alpha-50",
      "cssVar": "--primitive-green-dark-alpha-50"
    },
    {
      "name": "green-dark-alpha-60",
      "cssVar": "--primitive-green-dark-alpha-60"
    },
    {
      "name": "green-dark-alpha-70",
      "cssVar": "--primitive-green-dark-alpha-70"
    },
    {
      "name": "green-dark-alpha-80",
      "cssVar": "--primitive-green-dark-alpha-80"
    },
    {
      "name": "green-dark-alpha-90",
      "cssVar": "--primitive-green-dark-alpha-90"
    },
    {
      "name": "green-dark-alpha-100",
      "cssVar": "--primitive-green-dark-alpha-100"
    },
    {
      "name": "green-dark-alpha-110",
      "cssVar": "--primitive-green-dark-alpha-110"
    },
    {
      "name": "green-dark-alpha-120",
      "cssVar": "--primitive-green-dark-alpha-120"
    },
    {
      "name": "green-dark-alpha-130",
      "cssVar": "--primitive-green-dark-alpha-130"
    },
    {
      "name": "green-dark-alpha-140",
      "cssVar": "--primitive-green-dark-alpha-140"
    },
    {
      "name": "green-dark-alpha-150",
      "cssVar": "--primitive-green-dark-alpha-150"
    }
  ],
  "yellow-dark": [
    {
      "name": "yellow-dark-10",
      "cssVar": "--primitive-yellow-dark-10"
    },
    {
      "name": "yellow-dark-20",
      "cssVar": "--primitive-yellow-dark-20"
    },
    {
      "name": "yellow-dark-30",
      "cssVar": "--primitive-yellow-dark-30"
    },
    {
      "name": "yellow-dark-40",
      "cssVar": "--primitive-yellow-dark-40"
    },
    {
      "name": "yellow-dark-50",
      "cssVar": "--primitive-yellow-dark-50"
    },
    {
      "name": "yellow-dark-60",
      "cssVar": "--primitive-yellow-dark-60"
    },
    {
      "name": "yellow-dark-70",
      "cssVar": "--primitive-yellow-dark-70"
    },
    {
      "name": "yellow-dark-80",
      "cssVar": "--primitive-yellow-dark-80"
    },
    {
      "name": "yellow-dark-90",
      "cssVar": "--primitive-yellow-dark-90"
    },
    {
      "name": "yellow-dark-100",
      "cssVar": "--primitive-yellow-dark-100"
    },
    {
      "name": "yellow-dark-110",
      "cssVar": "--primitive-yellow-dark-110"
    },
    {
      "name": "yellow-dark-120",
      "cssVar": "--primitive-yellow-dark-120"
    },
    {
      "name": "yellow-dark-130",
      "cssVar": "--primitive-yellow-dark-130"
    },
    {
      "name": "yellow-dark-140",
      "cssVar": "--primitive-yellow-dark-140"
    },
    {
      "name": "yellow-dark-150",
      "cssVar": "--primitive-yellow-dark-150"
    }
  ],
  "yellow-dark-alpha": [
    {
      "name": "yellow-dark-alpha-10",
      "cssVar": "--primitive-yellow-dark-alpha-10"
    },
    {
      "name": "yellow-dark-alpha-20",
      "cssVar": "--primitive-yellow-dark-alpha-20"
    },
    {
      "name": "yellow-dark-alpha-30",
      "cssVar": "--primitive-yellow-dark-alpha-30"
    },
    {
      "name": "yellow-dark-alpha-40",
      "cssVar": "--primitive-yellow-dark-alpha-40"
    },
    {
      "name": "yellow-dark-alpha-50",
      "cssVar": "--primitive-yellow-dark-alpha-50"
    },
    {
      "name": "yellow-dark-alpha-60",
      "cssVar": "--primitive-yellow-dark-alpha-60"
    },
    {
      "name": "yellow-dark-alpha-70",
      "cssVar": "--primitive-yellow-dark-alpha-70"
    },
    {
      "name": "yellow-dark-alpha-80",
      "cssVar": "--primitive-yellow-dark-alpha-80"
    },
    {
      "name": "yellow-dark-alpha-90",
      "cssVar": "--primitive-yellow-dark-alpha-90"
    },
    {
      "name": "yellow-dark-alpha-100",
      "cssVar": "--primitive-yellow-dark-alpha-100"
    },
    {
      "name": "yellow-dark-alpha-110",
      "cssVar": "--primitive-yellow-dark-alpha-110"
    },
    {
      "name": "yellow-dark-alpha-120",
      "cssVar": "--primitive-yellow-dark-alpha-120"
    },
    {
      "name": "yellow-dark-alpha-130",
      "cssVar": "--primitive-yellow-dark-alpha-130"
    },
    {
      "name": "yellow-dark-alpha-140",
      "cssVar": "--primitive-yellow-dark-alpha-140"
    },
    {
      "name": "yellow-dark-alpha-150",
      "cssVar": "--primitive-yellow-dark-alpha-150"
    }
  ],
  "purple-dark": [
    {
      "name": "purple-dark-10",
      "cssVar": "--primitive-purple-dark-10"
    },
    {
      "name": "purple-dark-20",
      "cssVar": "--primitive-purple-dark-20"
    },
    {
      "name": "purple-dark-30",
      "cssVar": "--primitive-purple-dark-30"
    },
    {
      "name": "purple-dark-40",
      "cssVar": "--primitive-purple-dark-40"
    },
    {
      "name": "purple-dark-50",
      "cssVar": "--primitive-purple-dark-50"
    },
    {
      "name": "purple-dark-60",
      "cssVar": "--primitive-purple-dark-60"
    },
    {
      "name": "purple-dark-70",
      "cssVar": "--primitive-purple-dark-70"
    },
    {
      "name": "purple-dark-80",
      "cssVar": "--primitive-purple-dark-80"
    },
    {
      "name": "purple-dark-90",
      "cssVar": "--primitive-purple-dark-90"
    },
    {
      "name": "purple-dark-100",
      "cssVar": "--primitive-purple-dark-100"
    },
    {
      "name": "purple-dark-110",
      "cssVar": "--primitive-purple-dark-110"
    },
    {
      "name": "purple-dark-120",
      "cssVar": "--primitive-purple-dark-120"
    },
    {
      "name": "purple-dark-130",
      "cssVar": "--primitive-purple-dark-130"
    },
    {
      "name": "purple-dark-140",
      "cssVar": "--primitive-purple-dark-140"
    },
    {
      "name": "purple-dark-150",
      "cssVar": "--primitive-purple-dark-150"
    }
  ],
  "purple-dark-alpha": [
    {
      "name": "purple-dark-alpha-10",
      "cssVar": "--primitive-purple-dark-alpha-10"
    },
    {
      "name": "purple-dark-alpha-20",
      "cssVar": "--primitive-purple-dark-alpha-20"
    },
    {
      "name": "purple-dark-alpha-30",
      "cssVar": "--primitive-purple-dark-alpha-30"
    },
    {
      "name": "purple-dark-alpha-40",
      "cssVar": "--primitive-purple-dark-alpha-40"
    },
    {
      "name": "purple-dark-alpha-50",
      "cssVar": "--primitive-purple-dark-alpha-50"
    },
    {
      "name": "purple-dark-alpha-60",
      "cssVar": "--primitive-purple-dark-alpha-60"
    },
    {
      "name": "purple-dark-alpha-70",
      "cssVar": "--primitive-purple-dark-alpha-70"
    },
    {
      "name": "purple-dark-alpha-80",
      "cssVar": "--primitive-purple-dark-alpha-80"
    },
    {
      "name": "purple-dark-alpha-90",
      "cssVar": "--primitive-purple-dark-alpha-90"
    },
    {
      "name": "purple-dark-alpha-100",
      "cssVar": "--primitive-purple-dark-alpha-100"
    },
    {
      "name": "purple-dark-alpha-110",
      "cssVar": "--primitive-purple-dark-alpha-110"
    },
    {
      "name": "purple-dark-alpha-120",
      "cssVar": "--primitive-purple-dark-alpha-120"
    },
    {
      "name": "purple-dark-alpha-130",
      "cssVar": "--primitive-purple-dark-alpha-130"
    },
    {
      "name": "purple-dark-alpha-140",
      "cssVar": "--primitive-purple-dark-alpha-140"
    },
    {
      "name": "purple-dark-alpha-150",
      "cssVar": "--primitive-purple-dark-alpha-150"
    }
  ]
};
