import Button from "./Button";
import { useTranslation } from "react-i18next";

const ProgramTile = ({ title, image, text, url }) => {
  const {t} = useTranslation();

  return (
    <div className="bg-n-1 rounded-lg w-auto h-auto order-2 border-n-8 p-8 shadow-sm flex flex-col justify-center items-center gap-2">
      <p className="font-lg font-semibold shadow-sm">{title}</p>
      <img src={image} className="rounded-lg w-7/10 h-3/10"></img>
      <p className="font-sm">{text}</p>
      <Button>{t(`programs.programTiles.buttonText`)}</Button>
    </div>
  )
}

export default ProgramTile;