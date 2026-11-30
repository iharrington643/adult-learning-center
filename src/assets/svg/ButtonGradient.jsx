const ButtonGradient = () => (
    <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
            <linearGradient id="buttonOrangeLeft" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FFAD61" />
                <stop offset="100%" stopColor="#F58232" />
            </linearGradient>

            <linearGradient id="buttonOrangeRight" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFAD61" />
                <stop offset="100%" stopColor="#F58232" />
            </linearGradient>
        </defs>
    </svg>
);

export default ButtonGradient;