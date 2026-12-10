import Button from "./Button";
import { useState, useEffect, useRef } from 'react';
import DropdownContent from "./DropdownContent";

const Dropdown = ({ buttonText, content }) => {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef();

    const toggleDropdown = () => {
        setOpen(open => !open);
    };

    useEffect(() => {
        const handler = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener("click", handler);

        return () => {
            document.removeEventListener("click", handler);
        };
    }, [dropdownRef])

    return (
        <div className="relative mr-2 w-[clamp(150px,calc(150px+((100vw-1060px)/21.5)),190px)]" ref={dropdownRef}>
            <Button onClick={toggleDropdown} className="w-full hidden min-[1060px]:block mr-1 transition-colors text-shadow-2xs
            text-shadow-n-6/50 whitespace-nowrap text-[19px] text-n-1 hover:text-n-1]">
                {buttonText}
            </Button>
            <DropdownContent open={open} onClick={() => setOpen(false)}>{content}</DropdownContent>
        </div>
    )
}

export default Dropdown;