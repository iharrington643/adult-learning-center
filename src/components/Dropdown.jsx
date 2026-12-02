import Button from "./Button";
import DropdownContent from "./DropdownContent";

const Dropdown = ({buttonText, content}) => {
    return (
        <div>
            <Button className="hidden min-[1060px]:block mr-2 
            transition-colors text-shadow-2xs text-shadow-n-6/50 whitespace-nowrap text-[19px] text-n-1 hover:text-n-1">
                {buttonText}
            </Button>
            <DropdownContent>{content}</DropdownContent>
        </div>
    )
}

export default Dropdown;