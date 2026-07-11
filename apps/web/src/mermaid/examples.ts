import type { Language, TranslationKey } from "../i18n/translations";

export interface DiagramExample {
  id: string;
  nameKey: TranslationKey;
  source: Record<Language, string>;
}

export const EXAMPLES: DiagramExample[] = [
  {
    id: "basic",
    nameKey: "exampleBasic",
    source: {
      ru: `flowchart TD
  A[Начало] --> B[Шаг 1]
  B --> C[Шаг 2]
  C --> D[Конец]`,
      en: `flowchart TD
  A[Start] --> B[Step 1]
  B --> C[Step 2]
  C --> D[End]`,
    },
  },
  {
    id: "branching",
    nameKey: "exampleBranching",
    source: {
      ru: `flowchart TD
  A[Начало] --> B{Есть данные?}
  B -Да-> C[Обработать]
  B -Нет-> D[Запросить данные]
  D --> B
  C --> E[Конец]`,
      en: `flowchart TD
  A[Start] --> B{Have data?}
  B -Yes-> C[Process]
  B -No-> D[Request data]
  D --> B
  C --> E[End]`,
    },
  },
  {
    id: "styles",
    nameKey: "exampleStyles",
    source: {
      ru: `flowchart LR
  A[Старт] [teal] --> B(Проверка)
  B <-Ошибка-> C{Есть проблема?} [-.-]
  C -Нет-> D([Готово]) [green] [--]
  C -Да-> E((Стоп)) [red]`,
      en: `flowchart LR
  A[Start] [teal] --> B(Check)
  B <-Error-> C{Any problem?} [-.-]
  C -No-> D([Done]) [green] [--]
  C -Yes-> E((Stop)) [red]`,
    },
  },
  {
    id: "shapes",
    nameKey: "exampleShapes",
    source: {
      ru: `flowchart TB
  A[Прямоугольник]
  B(Скруглённый)
  C([Таблетка])
  D((Круг))
  E{Ромб}
  A --> B --> C --> D --> E`,
      en: `flowchart TB
  A[Rectangle]
  B(Rounded)
  C([Stadium])
  D((Circle))
  E{Diamond}
  A --> B --> C --> D --> E`,
    },
  },
];
