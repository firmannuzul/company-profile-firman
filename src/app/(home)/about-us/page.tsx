import { Footer } from "@/components/footer";
import Navbar from "@/components/Navbar";
import Image from "next/image";

const page = () => {
  return (
    <div>
      <Navbar />

      <h5 className="container mx-auto justify-baseline p-4 text-6xl">
        About Us
      </h5>
      <p className="container mx-auto px-4 py-3 text-xl">
        Mastercard is committed to driving initiatives that build global
        acceptance, recognition, and preference for our brands. The result is
        superior value for all of our stakeholders: financial institutions,
        merchants, governments, businesses, and consumers.
      </p>

      <div className="container mx-auto justify-baseline space-y-4 p-4">
        <h1 className="text-3xl">Company History</h1>
        <p className="text-xl">
          Mastercard, founded in 1966 as the Interbank Card Association (ICA),
          emerged as a collaborative network of U.S. banks competing with
          BankAmericard (now Visa). Rebranded as MasterCard in 1979, the company
          rapidly expanded globally, introducing innovations like the magnetic
          stripe and electronic authorization. After merging with Europay
          International in 2002, Mastercard went public in 2006 and evolved into
          a leading global fintech company. Today, headquartered in Purchase,
          New York, Mastercard operates in over 210 countries, driving
          innovation in digital payments, AI, cybersecurity, open banking, and
          blockchain, while its iconic overlapping red and yellow circles and
          the “Priceless” campaign symbolize its commitment to secure, seamless,
          and inclusive financial connectivity worldwide.
        </p>
      </div>

      <div className="container mx-auto justify-baseline p-4">
        <h1 className="text-3xl">Teams</h1>
      </div>

      <div className="container mx-auto grid md:grid-cols-3 gap-8 p-4">
        <div className="space-y-2 rounded-xl p-8">
          <Image src="/gelileo.jpg" alt="logo" width={500} height={300} />
          <h2 className="line-clamp-5 text-xl font-bold text-orange-400">
            Galileo Galilei
          </h2>
          <p className="text-md">Chief Executive Officer</p>
        </div>

        <div className="space-y-2 rounded-xl p-8">
          <Image src="/thomasedison.jpg" alt="logo" width={500} height={300} />
          <h2 className="line-clamp-5 text-xl font-bold text-orange-400">
            Thomas Alva Edison
          </h2>
          <p className="text-md">Chief Financial Officer</p>
        </div>

        <div className="space-y-2 rounded-xl p-8">
          <Image
            src="/alberteinstein.jpg"
            alt="logo"
            width={500}
            height={300}
          />
          <h2 className="line-clamp-5 text-xl font-bold text-orange-400">
            Albert Einstein
          </h2>
          <p className="text-md">Chief Technology Officer</p>
        </div>
      </div>

      <div className="container mx-auto justify-baseline space-y-4 p-4">
        <h1 className="text-3xl">Culture</h1>
        <p className="container mx-auto space-y-5 text-xl">
          We foster a culture of teamwork, valuing each unique perspective.
          Success comes from working together, creating a sense of belonging and
          community. Through collaboration, candor and care, we build strong
          relationships and deliver impactful work as one team.
        </p>
      </div>

      <div className="space-y-5">
        <Image
          src="/logo.png"
          alt="logo"
          width={100}
          height={500}
          className="mx-auto"
        />
      </div>
      <Footer />
    </div>
  );
};

export default page;
