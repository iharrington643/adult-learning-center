import { useTranslation } from "react-i18next";
import homebg from "../assets/homebg.png";

const Hero = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="h-auto w-full bg-n-1 border-t-8 border-n-8 pt-30 pb-20 flex items-center flex-col gap-6 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${homebg})` }}>
      <div className="text-[50px] tracking-tight text-shadow-xs text-shadow-n-6/50 text-n-6 font-medium tracking-wide">{t(`hero.heading`)}</div>
      <div className="space-y-4 leading-relaxed bg-n-1 shadow-sm text-md w-[80vw] h-4/5 border-2 border-n-12 p-8 font-extralight rounded-lg">
        {Object.values(t("hero.desc", { returnObjects: true })).map((item, index) => (
          <p key="index">{item}</p>
        ))}
      </div>
      <div className="w-[80vw] h-4/5 flex flex-row">
        <div className="leading-loose bg-n-1 shadow-sm text-md w-1/2 h-4/5 border-2 border-n-8 p-8 rounded-lg">
          <span className="font-bold text-xl">{t(`hero.req.caption`)}</span>
          <ul className="list-[circle] list-outside">
            {[1, 2, 3].map((i) => (
              <li key={i} className="font-light">{t(`hero.req.req${i}`)}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Hero;