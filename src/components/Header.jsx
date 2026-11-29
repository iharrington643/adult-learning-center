import cai from "../assets/cai.png";
import { navigation } from "../constants";

const Header = () => {
    return (
        <div className="fixed top-0 w-full z-50 bg-n-8/90 
        backdrop-blur-sm border-b border-n-6 lg:bg-n-8/90
        lg:backdrop-blur-sm">
            <div className= "flex items-center h-16 px-2 lg:px-4 xl:px-5">
                <a className="flex items-center gap-1 xl:mr-8" href="#hero">
                    <img src={cai} width={90} height={40} 
                    alt="Adult Learning Center" />
                    <span className="text-xl font-ubuntu font-bold tracking-wide text-n-6 whitespace-nowrap">
                        Adult Learning Center
                    </span>
                </a>

                <nav className="hidden min-[1060px]:flex static ml-auto bg-transparent">
                    <div className="relative z-2 flex flex-row items-center justify-between m-auto
                    lg:flex-row">
                        {navigation.map((item) => (
                            <a key={item.id} href={item.url}
                            className={`block relative whitespace-nowrap font-ubuntu font-bold text-sm
                            text-n-6 transition-colors hover:text-n-1
                            ${item.onlyMobile ? 'lg:hidden' : ""} px-6 py-6
                            md:py-8 lg:-mr-0.25 lg:text-xs lg:font-semibold`}
                            >
                                {item.title}
                            </a>
                        ))}
                    </div>
                </nav>
            </div>
        </div>
    ); 
};

export default Header;