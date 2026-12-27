import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.scss";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant: "primary" | "secondary" | "danger" | "success";
}

const Button = ({ children, variant, ...rest }: ButtonProps) => {
  return (
    <button className={`${styles.btn} ${styles[variant]}`} {...rest}>
      {children}
    </button>
  );
};

export default Button;
