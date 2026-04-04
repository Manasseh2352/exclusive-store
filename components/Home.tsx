
import Image from "next/image";
import { FaChevronRight } from "react-icons/fa";
const gender = [
    "Women's Fashion",
    "Men's Fashion"
]

const categories = [
    "Electronics",
    "Home & Lifestyle",  
    "Medicin",  
    "Sports & Outdoor",
    "Baby's & Toys",
    "Automotive",
    "Groceries & Pets",
    "Health & Beauty",
]

export default function Page() {
    return (
        <div className="flex mx-10 lg:mx-40">
           <div className="border-gray-400 border-r-2">
             <div className="mt-10">
                {gender.map((gender, index) => (
                <div key={index} className="p-2 w-60 ">
                    <h2 className="text-sm flex gap-20 font-light">{gender}<FaChevronRight /></h2>
                </div>
             ))}
            {categories.map((category, index) => (
                <div key={index} className="p-2 ">
                    <h2 className="text-sm font-light">{category}</h2>
                </div>
            ))}
             </div>
           </div>

            <div className="flex w-full justify-center m-10">
                 <Image
                    src='/Frame 560.png'
                    width={1000}
                    height={1000}
                    alt="slide"
                    />
                        </div>
        </div>    
    );
}