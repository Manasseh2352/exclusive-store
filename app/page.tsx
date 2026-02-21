
import FlashSales from "@/components/FlashSales";
import Categories from "@/components/Categories";
import BestSale from "@/components/BestSale";
import Home from "@/components/Home";
import Navbar from "@/components/Navbar";

export default function Page() {
  return (
    <div className="mt-27">
      <Navbar />
      <Home />
      <FlashSales />
      <Categories/>
      <BestSale/>
    </div>
  );
}