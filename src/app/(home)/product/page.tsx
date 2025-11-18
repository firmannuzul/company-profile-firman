import { Footer } from "@/components/footer";
import Navbar from "@/components/Navbar";
import Image from "next/image";

const page = () => {
  return (
    <div>
      <Navbar />
      <h5 className="container mx-auto justify-baseline p-4 text-6xl">
        Solutions
      </h5>
      <p className="container mx-auto px-4 py-3 text-xl">
        Driving efficiency and value for our customers and empowering them to
        solve business problems from end-to-end
      </p>

      <div className="container mx-auto grid md:grid-cols-3 gap-8 p-4">
        <div className="space-y-2 rounded-xl p-8">
          <Image src="/produk1.png" alt="logo" width={500} height={300} />
          <p className="w-fit rounded-sm bg-yellow-400 px-4 text-sm text-black">
            Product
          </p>
          <h2 className="line-clamp-5 text-xl font-bold text-orange-400">
            Acquiring Optimizer
          </h2>
          <p className="text-md">
            Empowering acquiring banks to grow and strengthen merchant
            relationships.
          </p>
        </div>

        <div className="space-y-2 rounded-xl p-8">
          <Image src="/produk2.png" alt="logo" width={500} height={300} />
          <p className="w-fit rounded-sm bg-yellow-400 px-4 text-sm text-black">
            Product
          </p>
          <h2 className="line-clamp-5 text-xl font-bold text-orange-400">
            Advisors
          </h2>
          <p className="text-md">
            Mastercard Advisors business consulting services solve challenges
            using expertise in strategy, analytics, consumer loyalty, risk,
            sustainability, and payments.
          </p>
        </div>

        <div className="space-y-2 rounded-xl p-8">
          <Image src="/produk3.png" alt="logo" width={500} height={300} />
          <p className="w-fit rounded-sm bg-yellow-400 px-4 text-sm text-black">
            Product
          </p>
          <h2 className="line-clamp-5 text-xl font-bold text-orange-400">
            Business Card Acquisition
          </h2>
          <p className="text-md">
            Acquire and engage new SME customers with Mastercard’s Business Card
            Acquisition.
          </p>
        </div>

        <div className="space-y-2 rounded-xl p-8">
          <Image src="/produk4.png" alt="logo" width={500} height={300} />
          <p className="w-fit rounded-sm bg-yellow-400 px-4 text-sm text-black">
            Product
          </p>
          <h2 className="line-clamp-5 text-xl font-bold text-orange-400">
            Commercial Card Insights
          </h2>
          <p className="text-md">
            Providing a comprehensive view into the commercial card market.
          </p>
        </div>

        <div className="space-y-2 rounded-xl p-8">
          <Image src="/produk5.png" alt="logo" width={500} height={300} />
          <p className="w-fit rounded-sm bg-yellow-400 px-4 text-sm text-black">
            Product
          </p>
          <h2 className="line-clamp-5 text-xl font-bold text-orange-400">
            Contactless Optimization
          </h2>
          <p className="text-md">
            Launch, manage and optimize contactless payments across your
            portfolio
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default page;
