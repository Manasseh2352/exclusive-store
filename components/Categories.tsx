
import { FiSmartphone } from "react-icons/fi";
import { RiComputerLine } from "react-icons/ri";
import { TbDeviceWatchStats } from "react-icons/tb";
import { IoCameraOutline } from "react-icons/io5";
import { IoHeadsetOutline } from "react-icons/io5";
import { IoGameControllerOutline } from "react-icons/io5"

const Categories = [
    {
        icon: <FiSmartphone className="text-6xl "/>,
        name: "Phones"
    },
    {
        icon: <RiComputerLine className="text-6xl "/>,
        name: "Computers"
    },
    {
        icon: <TbDeviceWatchStats className="text-6xl "/>,
        name: "Watches"
    },
    {
        icon: <IoCameraOutline className="text-6xl "/>,
        name: "Cameras"
    },
    {
        icon: <IoHeadsetOutline className="text-6xl"/>,
        name: "Headsets"
    },
    {
        icon: <IoGameControllerOutline className="text-6xl"/>,
        name: "Gaming"
    },
]



export default function Page() {
    return (
        <div className="mx-10 lg:mx-40 mt-30 mb-20 border-b-2 border-[#7D8184] pb-12">
            <div className="flex gap-2 text-center items-center mb-5">
            <span className="w-5 h-10 bg-[#DB4444] rounded"></span>
            <h3 className="text-[#DB4444]">Categories</h3>
        </div>

        <div className="flex mb-10">
            <h1 className="text-[36px] font-bold">Browse By Category</h1>
            <div>
                {/* coutdown here */}
            </div>
        </div>

        <div className="flex gap-5 lg:justify-between mt-5 w-full overflow-x-auto scroll-smooth no-scrollbar snap-x snap-mandatory">
            {Categories.map((category, index) => (
                <div key={index} className="border-2 border-[#7D8184] hover:border-0 p-10 rounded flex flex-col items-center hover:bg-[#DB4444] hover:text-white">
                    <p>{category.icon}</p>
                    <p>{category.name}</p>
                </div>
            ))}
        </div>
    </div>
    );
}