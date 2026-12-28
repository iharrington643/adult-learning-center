import Button from "./Button";
import { useTranslation } from "react-i18next";

const ProgramTile = ({ title, image, text, url }) => {
  const {t} = useTranslation();

  return (
    <div className="bg-n-1 rounded-lg w-1/3 h-auto order-2 border-n-8 border-2 p-8 shadow-sm flex flex-col justify-center items-center gap-2">
      <p className="font-lg font-semibold drop-shadow-sm">{title}</p>
      <img src={image} className="rounded-lg w-7/10 h-3/10"></img>
      <p className="font-sm">{text}</p>
      <Button className="text-n-1 font-md w-auto whitespace-nowrap text-shadow-n-6/50">{t(`programs.programTiles.buttonText`)}</Button>
    </div>
  )
}

export default ProgramTile;