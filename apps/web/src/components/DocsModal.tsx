import { Modal } from "./Modal";

interface DocsModalProps {
  onClose: () => void;
}

export function DocsModal({ onClose }: DocsModalProps) {
  return (
    <Modal title="📖 Документация по синтаксису" onClose={onClose} width={560}>
      <div className="triton-docs">
        <section>
          <h3>Структура</h3>
          <pre>{`flowchart TB
  A[Узел]
  A --> B`}</pre>
          <p>Направление: TB, BT, LR, RL — также меняется в тулбаре.</p>
        </section>

        <section>
          <h3>Формы узлов</h3>
          <pre>{`A[Прямоугольник]
A(Скруглённый)
A([Таблетка])
A((Круг))
A{Ромб}`}</pre>
        </section>

        <section>
          <h3>Стрелки и метки</h3>
          <pre>{`A --> B         обычная
A <-- B         обратная
A <--> B        двунаправленная
A -Текст-> B    с меткой
A <-Текст-> B   двунаправленная с меткой
A <-Текст- B    обратная с меткой`}</pre>
        </section>

        <section>
          <h3>Цвет и стиль стрелки</h3>
          <pre>{`A -Да-> B [red]      цвет
A -Да-> B [--]       прерывистая
A -Да-> B [-.-]      прерывистая с точками
A -Да-> B [red] [--] можно сочетать`}</pre>
        </section>

        <section>
          <h3>Цвет и позиция узла</h3>
          <pre>{`A[Начало] [red]
A[Начало] [pin=120,340]`}</pre>
          <p>
            Позицию проще закрепить кнопкой «📌» в тулбаре — координаты подставятся
            автоматически из текущего положения на канвасе.
          </p>
        </section>

        <section>
          <h3>Действия на канвасе</h3>
          <ul>
            <li>Двойной клик по узлу или подписи ребра — переименовать</li>
            <li>Тянуть от точки на границе узла — создать связь</li>
            <li>Выбрать узел/ребро — открыть его настройки в тулбаре</li>
            <li>Delete/Backspace — удалить выбранное</li>
          </ul>
        </section>
      </div>
    </Modal>
  );
}
