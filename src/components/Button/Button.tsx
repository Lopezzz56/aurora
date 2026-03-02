import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    fullWidth?: boolean;
    to?: string;
}

export function Button({
    children,
    variant = 'primary',
    fullWidth = false,
    className = '',
    to,
    ...props
}: ButtonProps) {
    const cn = `${styles.button} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''} ${className}`;

    if (to) {
        return (
            <Link to={to} className={cn}>
                {children}
            </Link>
        );
    }

    return (
        <button className={cn} {...props}>
            {children}
        </button>
    );
}
