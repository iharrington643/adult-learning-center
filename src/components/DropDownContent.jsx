const DropdownContent = ({ open, children, onClick }) => {
    return (
        <div onClick={onClick} className={`absolute w-full flex flex-col items-center font-sora font-light text-[16px]
        p-2 mt-1 bg-n-1 rounded-lg shadow-[0px_8px_24px_rgba(149,157,165,0.2)]
        max-h-[40vh] transition-all duration-100 ease-in-out 
        ${open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-[-2%]"}`}>
            {children}
        </div>
    );
};

export default DropdownContent;