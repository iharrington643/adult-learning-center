import { useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

const Carousel = ({ data }) => {
    const [slide, setSlide] = useState(0);

    const nextSlide = () => {

    }

    const prevSlide = () => {

    }

    return (
        <div className="relative flex justify-center items-center w-[600px] h-[400px]">
            <BsArrowLeftCircleFill className="absolute left-4 w-[2rem] h-[2rem] text-n-1 cursor-pointer" />
            {data.map((item, idx) => {
                return <img src={item.src} alt={item.alt} key={idx}
                    className={`rounded-lg shadow-[0px_0px_7px_#666] w-full h-full shrink-0 ${slide == idx ? "block" : "hidden"}`} />
            })}
            <BsArrowRightCircleFill className="absolute right-4 w-[2rem] h-[2rem] text-n-1 cursor-pointer" />

            <span className="flex absolute bottom-4">
                {data.map((_, idx) => {
                    return <button key={idx} onClick={null} className={`bg-n-1 h-2 w-2 border-none outline-none rounded-full my-0 mx-[0.2rem] ${slide === idx ? "bg-n-1" : "bg-n-4"}`}></button>
                })}
            </span>
        </div>
    );
};

export default Carousel;