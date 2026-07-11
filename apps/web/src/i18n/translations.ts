export type Language = "ru" | "en";

export const translations = {
  ru: {
    brand: "Тритон",

    directionTitle: "Направление лайаута",
    dirTB: "Сверху вниз",
    dirBT: "Снизу вверх",
    dirLR: "Слева направо",
    dirRL: "Справа налево",

    algorithmTitle: "Алгоритм автолайаута",
    algoHierarchical: "Иерархический",
    algoAdaptive: "Адаптивный",

    themeTitle: "Тема оформления",
    themeOcean: "Океан",
    themeLight: "Светлая",
    themeForest: "Лес",
    themeSunset: "Закат",
    themeNeutral: "Нейтральная",

    reLayoutTitle: "Пересчитать лайаут",

    newNodeShapeTitle: "Форма нового узла",
    shapeRect: "Прямоугольник",
    shapeRound: "Скруглённый",
    shapeStadium: "Таблетка",
    shapeCircle: "Круг",
    shapeDiamond: "Ромб",
    addNodeTitle: "Добавить узел",

    selectedNodeShapeTitle: "Форма выбранного узла",
    nodeColorTitle: "Цвет узла",
    pinTitle: "Закрепить позицию",
    unpinTitle: "Открепить позицию",

    edgeColorTitle: "Цвет стрелки",
    lineStyleTitle: "Стиль линии",
    lineSolid: "Сплошная",
    lineDashed: "Прерывистая",
    lineDashdot: "Прерывистая с точками",
    edgeDirectionTitle: "Направление стрелки",
    edgeDirForward: "Обычная →",
    edgeDirBackward: "Обратная ←",
    edgeDirBoth: "Двунаправленная ↔",

    copyCodeTitle: "Копировать код",
    exportPngTitle: "Экспорт PNG",
    exportSvgTitle: "Экспорт SVG",
    aiAgentTitle: "AI-агент",
    languageTitle: "Язык интерфейса",

    aiAgentHeading: "AI-агент",
    aiSettingsTitle: "Настройки AI-агента",
    closeTitle: "Закрыть",
    describeLabel: "Опишите диаграмму",
    describePlaceholder: "Например: процесс оформления заказа в интернет-магазине",
    generateButton: "Сгенерировать диаграмму",
    generatingButton: "Генерирую…",

    providerLabel: "Провайдер",
    providerLmStudio: "LM Studio (локально)",
    providerDeepSeek: "DeepSeek (облако)",
    baseUrlLabel: "Base URL",
    modelLabel: "Модель",
    apiKeyLabel: "API-ключ DeepSeek",
    serverUrlLabel: "Адрес backend-прокси",

    codeTitle: "Тритон-код",
    loadExamplePrefix: "Загрузить пример: ",
    docsTitle: "Документация по синтаксису",

    docModalTitle: "📖 Документация по синтаксису",
    docStructureHeading: "Структура",
    docStructureCode: `flowchart TB
  A[Узел]
  A --> B`,
    docStructureNote: "Направление: TB, BT, LR, RL — также меняется в тулбаре.",
    docShapesHeading: "Формы узлов",
    docShapesCode: `A[Прямоугольник]
A(Скруглённый)
A([Таблетка])
A((Круг))
A{Ромб}`,
    docArrowsHeading: "Стрелки и метки",
    docArrowsCode: `A --> B         обычная
A <-- B         обратная
A <--> B        двунаправленная
A -Текст-> B    с меткой
A <-Текст-> B   двунаправленная с меткой
A <-Текст- B    обратная с меткой`,
    docStyleHeading: "Цвет и стиль стрелки",
    docStyleCode: `A -Да-> B [red]      цвет
A -Да-> B [--]       прерывистая
A -Да-> B [-.-]      прерывистая с точками
A -Да-> B [red] [--] можно сочетать`,
    docNodeHeading: "Цвет и позиция узла",
    docNodeCode: `A[Начало] [red]
A[Начало] [pin=120,340]`,
    docNodeNote:
      "Позицию проще закрепить кнопкой «📌» в тулбаре — координаты подставятся автоматически из текущего положения на канвасе.",
    docActionsHeading: "Действия на канвасе",
    docAction1: "Двойной клик по узлу или подписи ребра — переименовать",
    docAction2: "Тянуть от точки на границе узла — создать связь",
    docAction3: "Выбрать узел/ребро — открыть его настройки в тулбаре",
    docAction4: "Delete/Backspace — удалить выбранное",

    pinnedTitle: "Позиция закреплена",

    docWhyHeading: "Чем это удобнее, чем Mermaid",
    docWhyLabelDesc: "Метка ребра — прямо в стрелке, без вертикальных чёрточек:",
    docWhyLabelCode: `A -->|Да| B      Mermaid
A -Да-> B        Тритон`,
    docWhyDirDesc: "Двунаправленные и обратные стрелки — из коробки, с настоящими наконечниками с обеих сторон (в Mermaid для flowchart такого нет):",
    docWhyDirCode: `A <--> B         двунаправленная
A <-- B          обратная`,
    docWhyStyleDesc:
      "Цвет и стиль стрелки задаются прямо на месте. В Mermaid для этого нужен отдельный linkStyle по номеру ребра — он слетает при любом изменении порядка рёбер:",
    docWhyStyleCode: `linkStyle 2 stroke:red,stroke-dasharray: 5 5   Mermaid (по индексу!)
A -Да-> B [red] [--]                           Тритон (прямо тут)`,
    docWhyNodeColorDesc: "Цвет узла — без объявления отдельного класса:",
    docWhyNodeColorCode: `classDef r fill:#f00; class A r;   Mermaid
A[Текст] [red]                     Тритон`,
    docWhyPinDesc: "Позицию узла можно закрепить — у Mermaid только полный автолайаут, без ручных исключений:",
    docWhyPinCode: `A[Текст] [pin=120,340]`,
    docWhyBilingualDesc: "Слова цвета и стиля понимаются и на русском, и на английском:",
    docWhyBilingualCode: `[red] [--]           или
[красный] [прерывистая]`,

    exampleBasic: "Простой поток",
    exampleBranching: "Ветвление",
    exampleStyles: "Цвет и стили",
    exampleShapes: "Все фигуры",
  },
  en: {
    brand: "Triton",

    directionTitle: "Layout direction",
    dirTB: "Top to bottom",
    dirBT: "Bottom to top",
    dirLR: "Left to right",
    dirRL: "Right to left",

    algorithmTitle: "Auto-layout algorithm",
    algoHierarchical: "Hierarchical",
    algoAdaptive: "Adaptive",

    themeTitle: "Color theme",
    themeOcean: "Ocean",
    themeLight: "Light",
    themeForest: "Forest",
    themeSunset: "Sunset",
    themeNeutral: "Neutral",

    reLayoutTitle: "Recalculate layout",

    newNodeShapeTitle: "New node shape",
    shapeRect: "Rectangle",
    shapeRound: "Rounded",
    shapeStadium: "Stadium",
    shapeCircle: "Circle",
    shapeDiamond: "Diamond",
    addNodeTitle: "Add node",

    selectedNodeShapeTitle: "Selected node shape",
    nodeColorTitle: "Node color",
    pinTitle: "Pin position",
    unpinTitle: "Unpin position",

    edgeColorTitle: "Arrow color",
    lineStyleTitle: "Line style",
    lineSolid: "Solid",
    lineDashed: "Dashed",
    lineDashdot: "Dash-dot",
    edgeDirectionTitle: "Arrow direction",
    edgeDirForward: "Forward →",
    edgeDirBackward: "Backward ←",
    edgeDirBoth: "Bidirectional ↔",

    copyCodeTitle: "Copy code",
    exportPngTitle: "Export PNG",
    exportSvgTitle: "Export SVG",
    aiAgentTitle: "AI agent",
    languageTitle: "Interface language",

    aiAgentHeading: "AI Agent",
    aiSettingsTitle: "AI Agent Settings",
    closeTitle: "Close",
    describeLabel: "Describe the diagram",
    describePlaceholder: "E.g.: an online store checkout process",
    generateButton: "Generate diagram",
    generatingButton: "Generating…",

    providerLabel: "Provider",
    providerLmStudio: "LM Studio (local)",
    providerDeepSeek: "DeepSeek (cloud)",
    baseUrlLabel: "Base URL",
    modelLabel: "Model",
    apiKeyLabel: "DeepSeek API key",
    serverUrlLabel: "Backend proxy address",

    codeTitle: "Triton-code",
    loadExamplePrefix: "Load example: ",
    docsTitle: "Syntax documentation",

    docModalTitle: "📖 Syntax documentation",
    docStructureHeading: "Structure",
    docStructureCode: `flowchart TB
  A[Node]
  A --> B`,
    docStructureNote: "Direction: TB, BT, LR, RL — also changeable in the toolbar.",
    docShapesHeading: "Node shapes",
    docShapesCode: `A[Rectangle]
A(Rounded)
A([Stadium])
A((Circle))
A{Diamond}`,
    docArrowsHeading: "Arrows and labels",
    docArrowsCode: `A --> B         forward
A <-- B         backward
A <--> B        bidirectional
A -Text-> B     with a label
A <-Text-> B    bidirectional with a label
A <-Text- B     backward with a label`,
    docStyleHeading: "Arrow color and style",
    docStyleCode: `A -Yes-> B [red]      color
A -Yes-> B [--]       dashed
A -Yes-> B [-.-]      dash-dot
A -Yes-> B [red] [--] can be combined`,
    docNodeHeading: "Node color and position",
    docNodeCode: `A[Start] [red]
A[Start] [pin=120,340]`,
    docNodeNote:
      "Easier to pin position with the \"📌\" toolbar button — coordinates are filled in automatically from the node's current place on the canvas.",
    docActionsHeading: "Canvas actions",
    docAction1: "Double-click a node or edge label to rename it",
    docAction2: "Drag from a point on a node's border to create a connection",
    docAction3: "Select a node/edge to open its settings in the toolbar",
    docAction4: "Delete/Backspace to remove the selection",

    pinnedTitle: "Position pinned",

    docWhyHeading: "Why this beats plain Mermaid",
    docWhyLabelDesc: "Edge label sits right inside the arrow, no pipe characters:",
    docWhyLabelCode: `A -->|Yes| B     Mermaid
A -Yes-> B       Triton`,
    docWhyDirDesc:
      "Bidirectional and backward arrows work out of the box, with real arrowheads on both ends (plain Mermaid flowcharts have no such thing):",
    docWhyDirCode: `A <--> B         bidirectional
A <-- B          backward`,
    docWhyStyleDesc:
      "Arrow color and style are set right where the edge is defined. Mermaid needs a separate linkStyle keyed by edge index — which breaks the moment you reorder or add an edge:",
    docWhyStyleCode: `linkStyle 2 stroke:red,stroke-dasharray: 5 5   Mermaid (by index!)
A -Yes-> B [red] [--]                          Triton (right here)`,
    docWhyNodeColorDesc: "Node color needs no separate class declaration:",
    docWhyNodeColorCode: `classDef r fill:#f00; class A r;   Mermaid
A[Text] [red]                      Triton`,
    docWhyPinDesc: "A node's position can be pinned — Mermaid only offers full auto-layout, no manual exceptions:",
    docWhyPinCode: `A[Text] [pin=120,340]`,
    docWhyBilingualDesc: "Color and style words are understood in both Russian and English:",
    docWhyBilingualCode: `[red] [--]           or
[красный] [прерывистая]`,

    exampleBasic: "Simple flow",
    exampleBranching: "Branching",
    exampleStyles: "Color and styles",
    exampleShapes: "All shapes",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["ru"];
