import { typography } from "../../styles/typography";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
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
  ...props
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
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
