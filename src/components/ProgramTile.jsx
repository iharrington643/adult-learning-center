import Button from "./Button";
import { useTranslation } from "react-i18next";

const ProgramTile = ({ title, image, text, url }) => {
  const {t} = useTranslation();

  return (
    <div className=" relative bg-n-1 rounded-lg w-1/3 h-auto border-2 border-n-8 border-2 p-8 shadow-sm flex flex-col items-center gap-8">
      <p className="text-xl font-semibold drop-shadow-xs whitespace-nowrap -mb-4">{title}</p>
      <img src={image} className="border-2 border-n-12 rounded-lg object-cover w-[300px] h-[210px]"></img>
      <p className="text-sm mb-20">{text}</p>
      <Button height="60px" className="drop-shadow-md absolute bottom-[20px] text-shadow-xs text-n-1 text-xl w-8/10 whitespace-nowrap text-shadow-n-6/30">{t(`programs.programTiles.buttonText`)}</Button>
    </div>
  )
}

export default ProgramTile;