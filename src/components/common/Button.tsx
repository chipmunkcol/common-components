import { typography } from "../../styles/typography";

interface ButtonProps {
  color?: "default" | "primary" | "secondary";
  size?: "sm" | "md" | "lg" | "icon";
  height?: "default" | "sm";
  border?: "none" | "primary" | "secondary";
  children: React.ReactNode;
  onClick?: () => void;
}

const Button = ({
  color = "default",
  size = "md",
  height = "default",
  border = "none",
  children,
  onClick,
}: ButtonProps) => {
  const baseStyle = `rounded-lg text-lg`;

  const colorStyle = {
    default: "bg-btn-default text-foreground-default",
    primary: "bg-btn-primary text-foreground-primary",
    secondary: "bg-btn-secondary text-foreground-secondary",
  };

  const sizeStyle = {
    sm: "w-[51px]",
    md: "w-[104px]",
    lg: "w-full",
    icon: "w-[110px]",
  };

  const heightStyle = {
    default: `h-[48px] ${typography.title01}`,
    sm: `h-[40px] ${typography.body01}`,
  };

  const borderStyle = {
    none: "",
    primary: "border",
    secondary: "border border-btn-border",
  };

  const buttonClassName = `${baseStyle} ${colorStyle[color]} ${sizeStyle[size]} ${heightStyle[height]} ${borderStyle[border]}`;

  return (
    <button
      onClick={onClick}
      className={buttonClassName}
      // className="font-medium"
      // className={` bg-btn-secondary text-foreground-secondary ${baseStyle} ${sizeStyle.md} `}
    >
      {children}
    </button>
  );
};

export default Button;
