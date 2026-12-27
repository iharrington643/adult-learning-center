import Button from "./Button";
import downloadFile from "../utils/downloadFile";
import { useTranslation } from "react-i18next";
import homebg from "../assets/homebg.png";

const Hero = () => {
  const {t} = useTranslation();

  return (
    <div className="h-auto w-full bg-n-1 border-t-8 border-n-8 pt-25 pb-25 flex items-center flex-col gap-6 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${homebg})` }}>
      <div className="text-[50px] text-center tracking-tight text-shadow-lg text-shadow-n-6/30 text-n-6 font-medium tracking-wide [-webkit-text-stroke:6px_white] [paint-order:stroke_fill]">
      Adult Learning Center
      </div>
      <div className="-mt-4 mb-4 h-1 w-[35vw] rounded-full bg-n-8 shadow-[0_0_8px_1px_rgba(var(--n-8))]" />
      <div className="space-y-4 leading-relaxed bg-n-1 shadow-sm text-md w-[80vw] h-4/5 border-2 border-n-12 p-8 font-extralight rounded-lg">
        {Object.values(t("hero.desc", { returnObjects: true })).map((item, index) => (
          <p key="index">{item}</p>
        ))}
      </div>
      <div className="w-[80vw] h-4/5 flex flex-row">
        <div className="leading-loose bg-n-1 shadow-sm text-md w-9/16 h-4/5 border-2 border-n-8 p-8 rounded-lg">
          <span className="font-bold text-xl">{t(`hero.req.caption`)}</span>
          <ul className="list-[circle] list-outside pl-6">
            {[1, 2, 3].map((i) => (
              <li key={i} className="font-light">{t(`hero.req.req${i}`)}</li>
            ))}
          </ul>
        </div>
        <div className="leading-loose text-xl w-7/16 h-4/5 pt-3 flex flex-col justify-center items-center gap-2">
            <div className="w-4/5 font-semibold tracking-wide text-xl whitespace-nowrap text-shadow-2xs mb-1">{t(`hero.handbooks.caption`)}</div>
            <Button height="65px" onClick={() => downloadFile(`${import.meta.env.BASE_URL}files/EnglishStudentHandbook.docx`, "English Student Handbook.docx")} 
            className="w-4/5 drop-shadow-md text-n-1 min-w-60 text-shadow-n-6/50 whitespace-nowrap text-shadow-2xs">{t(`hero.handbooks.en`)}</Button>
            <Button height="65px" onClick={() => downloadFile(`${import.meta.env.BASE_URL}files/SpanishStudentHandbook.docx`, "Spanish Student Handbook.docx")}
            className="w-4/5 drop-shadow-md text-n-1 min-w-60 text-shadow-n-6/50 whitespace-nowrap text-shadow-2xs">{t(`hero.handbooks.es`)}</Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;