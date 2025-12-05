
import FlashSales from "@/components/FlashSales";
import Home from "@/components/Home";
import Navbar from "@/components/Navbar";

export default function Page() {
  return (
    <div className="mt-27">
      <Navbar />
      <Home />
      <FlashSales />
    </div>
  );
}