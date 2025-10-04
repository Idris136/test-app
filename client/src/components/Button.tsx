import React from 'react';
import styles from '../styles/Button.module.scss';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'wide';
  solidBorder?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  solidBorder = false,
  children,
  className,
  ...props
}) => {
  const buttonClasses = [styles.button];

  if (variant === 'wide') {
    buttonClasses.push(styles.wideButton);
  }

  if (solidBorder) {
    buttonClasses.push(styles.solidBorder);
  }

  const finalClassName = className
    ? `${buttonClasses.join(' ')} ${className}`
    : buttonClasses.join(' ');

  return (
    <button className={finalClassName} {...props}>
      {children}
    </button>
  );
};

export default Button;
