import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

const Carousel = ({ data }) => {
    return (
        <div className="flex justify-center items-center w-[600px] h-[400px]">
            <BsArrowLeftCircleFill />
            {data.map((item, idx) => {
                return <img src={item.src} alt={item.alt} key={idx}
                    className="rounded-lg shadow-[0px_0px_7px_#666] w-full h-full" />
            })}
            <BsArrowRightCircleFill />

        </div>
    );
};

export default Carousel;