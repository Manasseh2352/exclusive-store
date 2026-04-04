import { BiHeart } from "react-icons/bi";
import { CiSearch } from "react-icons/ci";
import { HiOutlineShoppingCart } from "react-icons/hi2";



export default function Page() {
    return (
        <>
            <nav className="border-gray-400 border-b-2 fixed w-full z-50 top-0 bg-white">
                {/* Tag */}
                <div className="bg-black text-white flex justify-center items-center h-8 text-sm font-medium">
                    <div className="flex gap-2 ">
                        <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
                        <p className="underline">ShopNow</p>
                    </div>
                </div>

                {/* NavList */}
                <div className="bg-white mt-10 mb-2">
                    <div className="flex justify-between items-center mx-10 lg:mx-40">
                        <h1 className="text-2xl font-extrabold">Exclusive</h1>
                        {/* List */}
                        <ul className="hidden md:flex gap-10">
                            <li>Home</li>
                            <li>Contact</li>
                            <li>About</li>
                            <li>Sign Up</li>
                        </ul>

                        <div className="flex gap-5 items-center">
                            <div className="flex bg-[#D9D9D9] p-1 rounded"><input className="outline-none placeholder:text-sm" placeholder="What are you looking for?" type="text" /><CiSearch className="mt-1" /> </div>
                            <div className="flex gap-5">
                                <BiHeart className="text-2xl"/>
                                <HiOutlineShoppingCart className="text-2xl"/>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}