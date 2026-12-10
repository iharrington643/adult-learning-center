const DropdownItem = ({ children, onClick }) => {
    return (
        <div className="dropdown-item p-2 m-[0.1rem] w-full rounded-lg cursor-pointer hover:bg-n-2" onClick={onClick}>
            {children}
        </div >
    );
};

export default DropdownItem;