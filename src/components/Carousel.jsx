import { useState, useEffect } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

const Carousel = ({ data }) => {
    const [slide, setSlide] = useState(0);

    const nextSlide = () => {
        setSlide(slide === data.length - 1 ? 0 : slide + 1);
    }

    const prevSlide = () => {
        setSlide(slide === 0 ? data.length - 1 : slide - 1);
    }

    useEffect(() => {
        const interval = setInterval(() => {
            setSlide(current => current === data.length - 1 ? 0 : current + 1);
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative flex justify-center items-center w-full h-auto bg-gray-200">
            <div className="relative h-[clamp(390px,calc(35vw+50px),550px)] w-[min(100%,800px)] overflow-hidden">
                {data.map((item, idx) => {
                    return <img src={item.src} alt={item.alt} key={idx}
                        className={`absolute inset-0 w-full h-full object-cover ${slide === idx ? "opacity-100 blur-0" : "opacity-0 blur-sm"}
                        transition-all duration-500 ease-in-out`} />
                })}

                <BsArrowLeftCircleFill className="absolute left-4 top-1/2 -translate-y-1/2 w-[2rem] h-[2rem] text-n-1 cursor-pointer" onClick={prevSlide} />
                <BsArrowRightCircleFill className="absolute right-4 top-1/2 -translate-y-1/2 w-[2rem] h-[2rem] text-n-1 cursor-pointer" onClick={nextSlide} />

                <span className="flex absolute bottom-4 left-1/2 -translate-x-1/2">
                    {data.map((_, idx) => {
                        return <button key={idx} onClick={() => setSlide(idx)} className={`cursor-pointer h-2 w-2 border-none outline-[0.5px] outline-n-1 rounded-full my-0 mx-[0.2rem] ${slide === idx ? "bg-n-1" : "bg-n-5"}`}></button>
                    })}
                </span>
            </div>
        </div>
    );
};

export default Carousel;