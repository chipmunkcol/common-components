import { typography } from "../../styles/typography";

interface InputProps {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
  placeholder?: string;
  // rounded?: "none" | "sm" | "lg";
  required?: boolean;
  readonly?: boolean;
  maxLength?: number;
  minLength?: number;
}

const Input = ({
  onChange,
  value,
  placeholder = "텍스트를 입력해주세요.",
  required = false,
  readonly = false,
  maxLength,
  minLength,
}: InputProps) => {
  return (
    <input
      className={`w-full px-[16px] py-[12px] rounded-lg bg-input-bg-default border border-input-border-default text-foreground-black ${typography.body02}`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      readOnly={readonly}
      maxLength={maxLength}
      minLength={minLength}
    />
  );
};

export default Input;
