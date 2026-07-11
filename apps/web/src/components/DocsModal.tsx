import { Modal } from "./Modal";
import { useT } from "../i18n/useT";

interface DocsModalProps {
  onClose: () => void;
}

export function DocsModal({ onClose }: DocsModalProps) {
  const t = useT();

  return (
    <Modal title={t("docModalTitle")} onClose={onClose} width={560}>
      <div className="triton-docs">
        <section>
          <h3>{t("docWhyHeading")}</h3>
          <p>{t("docWhyLabelDesc")}</p>
          <pre>{t("docWhyLabelCode")}</pre>
          <p>{t("docWhyDirDesc")}</p>
          <pre>{t("docWhyDirCode")}</pre>
          <p>{t("docWhyStyleDesc")}</p>
          <pre>{t("docWhyStyleCode")}</pre>
          <p>{t("docWhyNodeColorDesc")}</p>
          <pre>{t("docWhyNodeColorCode")}</pre>
          <p>{t("docWhyPinDesc")}</p>
          <pre>{t("docWhyPinCode")}</pre>
          <p>{t("docWhyBilingualDesc")}</p>
          <pre>{t("docWhyBilingualCode")}</pre>
        </section>

        <section>
          <h3>{t("docStructureHeading")}</h3>
          <pre>{t("docStructureCode")}</pre>
          <p>{t("docStructureNote")}</p>
        </section>

        <section>
          <h3>{t("docShapesHeading")}</h3>
          <pre>{t("docShapesCode")}</pre>
        </section>

        <section>
          <h3>{t("docArrowsHeading")}</h3>
          <pre>{t("docArrowsCode")}</pre>
        </section>

        <section>
          <h3>{t("docStyleHeading")}</h3>
          <pre>{t("docStyleCode")}</pre>
        </section>

        <section>
          <h3>{t("docNodeHeading")}</h3>
          <pre>{t("docNodeCode")}</pre>
          <p>{t("docNodeNote")}</p>
        </section>

        <section>
          <h3>{t("docActionsHeading")}</h3>
          <ul>
            <li>{t("docAction1")}</li>
            <li>{t("docAction2")}</li>
            <li>{t("docAction3")}</li>
            <li>{t("docAction4")}</li>
          </ul>
        </section>
      </div>
    </Modal>
  );
}
