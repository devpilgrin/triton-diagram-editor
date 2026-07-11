export interface DiagramExample {
  id: string;
  name: string;
  source: string;
}

export const EXAMPLES: DiagramExample[] = [
  {
    id: "basic",
    name: "Простой поток",
    source: `flowchart TD
  A[Начало] --> B[Шаг 1]
  B --> C[Шаг 2]
  C --> D[Конец]`,
  },
  {
    id: "branching",
    name: "Ветвление",
    source: `flowchart TD
  A[Начало] --> B{Есть данные?}
  B -Да-> C[Обработать]
  B -Нет-> D[Запросить данные]
  D --> B
  C --> E[Конец]`,
  },
  {
    id: "styles",
    name: "Цвет и стили",
    source: `flowchart LR
  A[Старт] [teal] --> B(Проверка)
  B <-Ошибка-> C{Есть проблема?} [-.-]
  C -Нет-> D([Готово]) [green] [--]
  C -Да-> E((Стоп)) [red]`,
  },
  {
    id: "shapes",
    name: "Все фигуры",
    source: `flowchart TB
  A[Прямоугольник]
  B(Скруглённый)
  C([Таблетка])
  D((Круг))
  E{Ромб}
  A --> B --> C --> D --> E`,
  },
];
