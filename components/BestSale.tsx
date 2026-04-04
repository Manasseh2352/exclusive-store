import { CiHeart } from "react-icons/ci";
import { MdOutlineRemoveRedEye } from "react-icons/md";


const Flash =  [
    {
       img:"/img/pix (1).png",
        name:"Smart Watch",
        price:"$150.00",
        oldprice:"$200.00",
        rate:4.5,
        tag:'-40%'
    },
    {
       img:"/img/pix (1).png",
        name:"Smart Watch",
        price:"$150.00",
        oldprice:"$200.00",
        rate:4.5,
        tag:'-40%'
    },
    {
       img:"/img/pix (2).png",
        name:"Smart Watch",
        price:"$150.00",
        oldprice:"$200.00",
        rate:4.5,
        tag:'-40%'
    },
    {
       img:"/img/pix (2).png",
        name:"Smart Watch",
        price:"$150.00",
        oldprice:"$200.00",
        rate:4.5,
        tag:'-40%'
    },
    {
       img:"/img/pix (3).png",
        name:"Smart Watch",
        price:"$150.00",
        oldprice:"$200.00",
        rate:4.5,
        tag:'-40%'
    },
    {
       img:"/img/pix (3).png",
        name:"Smart Watch",
        price:"$150.00",
        oldprice:"$200.00",
        rate:4.5,
        tag:'-40%'
    },
    
]


export default function Page() {
    return (
        <div className="mx-10 lg:mx-40 mt-30 mb-20 border-b-2 border-[#7D8184] pb-12">
            <div className="flex gap-2 text-center items-center mb-5">
            <span className="w-5 h-10 bg-[#DB4444] rounded"></span>
            <h3 className="text-[#DB4444]">This Month</h3>
        </div>

        <div className="flex justify-between items-center mb-10">
            <h1 className="text-[36px] font-bold">Best Selling Products</h1>

            <button className="rounded bg-[#DB4444] py-2 px-10 font-light text-white">View All</button>
        </div>

        {/* Flash sale products */}
                <div className="flex gap-5 mt-5 lg:w-full overflow-x-auto scroll-smooth no-scrollbar snap-x snap-mandatory">
                    {Flash.map((item, index) => (
                        <div key={index} className="m-2">
                            <div className="bg-[#F5F5F5] border-[#F5F5F5] relative group border-2 w-50 m-2 items-center rounded">
        
                                {/* Tag, heart and eye icon */}
                               <div className="absolute flex z-10 justify-between w-full p-2">
                                    {/* <span className="bg-red-500 text-white h-fit text-[16px] px-2  rounded">{item.tag}</span> */}
                                    <div className="flex flex-col gap-2">
                                        <CiHeart className="text-2xl z-50 bg-[#FEFAF1] h-5 w-5 rounded-full"/>
                                        <MdOutlineRemoveRedEye className="text-2xl z-50 bg-[#FEFAF1] h-5 w-5 rounded-full" />
                                    </div>
                            </div>
        
                            {/* Product Images */}
                            <div className="m-10  ">
                                <img src={item.img}  className="flex justify-center w-50" /> 
                            </div> 
        
                            <div className="bg-black w-full items-center p-2 mt-2 text-center block md:absolute md:bottom-2 md:left-1/2 md:transform md:-translate-x-1/2 md:mt-0 md:opacity-0 md:group-hover:opacity-100 md:pointer-events-none md:group-hover:pointer-events-auto transition-opacity duration-200">
                                <button className=" text-white">Add to Cart</button>
                            </div>
                            </div>
        
                            <div className="m-2">
                                <p>{item.name}</p>
                                <div className="flex gap-5">
                                    <h3 className="font-bold">{item.price}</h3>
                                    <h3 className="line-through text-gray-500">{item.oldprice}</h3>
                                </div>
                                <p>{item.rate}</p>
                            </div>
                            
                        </div>
                    ))}
                </div>
        </div>
    );
}