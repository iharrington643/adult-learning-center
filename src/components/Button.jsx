import React from 'react';
import ButtonSvg from "../assets/svg/ButtonSvg";

const Button = ({ className, href, onClick, children, px }) => {
    const classes = `button relative inline-flex cursor-pointer
    hover:font-bold items-center justify-center h-[52px] transition-colors ${px || 'px-5'} ${className || ''}`;
    
    const spanClasses = "relative z-10";

    const renderButton = () => (
        <button className={classes}>
            <span className={spanClasses}>{children}</span>
            {ButtonSvg()}
        </button>
    )

    const renderLink = () => (
        <a href={href} className={classes}>
            <span className={spanClasses}>{children}</span>
            {ButtonSvg()}
        </a>
    )

    return href ? renderLink() : renderButton();
}

export default Button;
