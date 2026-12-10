import { useLocation } from 'react-router-dom';
import { useTranslation } from "react-i18next";

import cai from "../assets/cai.png";
import { navigation, languages } from "../constants";
import Dropdown from "./Dropdown";
import DropdownItem from "./DropdownItem";

const Header = () => {
    const pathName = useLocation();
    const { t, i18n } = useTranslation();

    return (
        <div className="relative w-full z-50 bg-n-8 
        backdrop-blur-sm border-b-3 border-n-13/50 lg:bg-n-8
        lg:backdrop-blur-sm">
            <div className="flex items-center h-16 px-2 lg:px-4 xl:px-5">
                <a className="flex items-center gap-1 xl:mr-8" href="#home">
                    <img src={cai} width={70} height={40}
                        alt="Adult Learning Center" />
                    <span className="text-lg font-sora font-bold tracking-wide text-n-6 whitespace-nowrap">
                        Adult Learning Center
                    </span>
                </a>

                <nav className="hidden min-[1060px]:flex static ml-auto bg-transparent">
                    <div className="relative z-2 flex flex-row items-center justify-between ml-0
                    gap-[1.25rem] lg:flex-row ">
                        {navigation.map((item) => (
                            <a key={item.id} href={item.url}
                                className={`block relative whitespace-nowrap font-sora font-bold text-[19px]
                            transition-colors ${item.onlyMobile ? 'min-[1060px]:hidden' : ""} 
                            py-6 md:py-8 lg:-mr-0.25
                            ${item.url === pathName.hash ? "text-n-1 text-shadow-2xs text-shadow-n-6/50" :
                                        "text-n-6 hover:text-n-1 hover:text-shadow-2xs hover:text-shadow-n-6/50"}`}>
                                {t(`header.${item.key}`)}
                            </a>
                        ))}

                        <div className="content">
                            <Dropdown buttonText={t("language")} content={<>
                                {languages.map((item) => (
                                    <DropdownItem id={item.id} onClick={() => i18n.changeLanguage(item.key)}>
                                        {t(`languages.${item.key}`)}
                                    </DropdownItem>
                                ))}
                            </>
                            }
                            />
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    );
};

export default Header;