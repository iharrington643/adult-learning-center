const DropdownContent = ({ open, children }) => {
    if (!open) return null;

    return (
        <div className="absolute w-full flex flex-col items-center font-sora font-light text-[16px]
        p-2 mt-1 bg-n-1 rounded-lg shadow-[0px_8px_24px_rgba(149,157,165,0.2)]
        max-h-[40vh] ">
            {children}
        </div>
    );
};

export default DropdownContent;