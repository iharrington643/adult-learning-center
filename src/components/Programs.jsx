import { useTranslation } from "react-i18next";
import { programTiles } from "../constants";

const Programs = () => {
  const {t} = useTranslation();

  return (
    <div className="h-auto w-full bg-n-1 pt-10 pb-25 flex items-center flex-col gap-6">
        <div className="text-[50px] text-center tracking-tight text-shadow-lg text-shadow-n-6/30 text-n-6 font-medium tracking-wide [-webkit-text-stroke:6px_white] [paint-order:stroke_fill]">
        {t(`programs.caption`)}
        </div>
        <div className="-mt-4 mb-4 h-1 w-[15vw] rounded-full bg-n-8 shadow-[0_0_8px_1px_rgba(var(--n-8))]" />
    </div>
  );
};

export default Programs;