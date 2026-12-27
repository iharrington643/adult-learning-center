import ButtonSvg from "../assets/svg/ButtonSvg";

const Button = ({ className, href, onClick, children, px, height = "52px" }) => {
    const classes = `button relative inline-flex cursor-pointer
    items-center justify-center transition-colors 
    transition-all duration-300 ease-out hover:brightness-115 
    hover:translate-y-0.25 ${px || 'px-4'} ${className || ''}`;
    
    const spanClasses = "relative z-10";

    const renderButton = () => (
        <button onClick={onClick} className={classes} style={{ height }}>
            <span className={spanClasses}>{children}</span>
            {ButtonSvg()}
        </button>
    )

    const renderLink = () => (
        <a href={href} className={classes} style={{ height }}>
            <span className={spanClasses}>{children}</span>
            {ButtonSvg()}
        </a>
    )

    return href ? renderLink() : renderButton();
}

export default Button;
