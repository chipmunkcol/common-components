import { typography } from "../../../styles/typography";
import Button from "../Button";

interface ConfirmModalProps {
  title: string;
  description: string;
  type: "alert" | "confirm";
  onConfirm?: () => void;
  onCancel?: () => void;

  confirmText?: string;
  cancelText?: string;
}

const ConfirmModal = ({
  title,
  description,
  type,
  onConfirm,
  onCancel,
  confirmText = "확인",
  cancelText = "취소",
}: ConfirmModalProps) => {
  return (
    <div className="bg-confirmModal-bg-default rounded-3xl flex flex-col gap-10 w-[480px] p-[24px] text-center">
      <div className="flex flex-col gap-4 ">
        <div className={typography.headline01}>{title}</div>
        <div className={typography.body00}>{description}</div>
      </div>

      {type === "alert" && (
        <Button color="primary" size="lg">
          확인
        </Button>
      )}

      {type === "confirm" && (
        <div className="flex justify-center gap-[21px]">
          <Button border="primary">{confirmText}</Button>
          <Button color="primary">{cancelText}</Button>
        </div>
      )}
    </div>
  );
};

export default ConfirmModal;
