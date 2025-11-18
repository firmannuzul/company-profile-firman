import Image from "next/image";

const jumbotron = () => {
  return (
    <div className="container mx-auto my-5 p-4">
      <div>
        <Image
          src="/jumbotron.jpg"
          alt="logo"
          width={1200}
          height={500}
          className="mx-auto"
        />
      </div>
      <div className="container mx-auto my-5 space-y-10 p-2">
        <h5 className="ml-36 text-5xl font-bold">Company Overview</h5>
        <p className="mr-22 ml-36 text-3xl">
          Mastercard powers economies and empowers people worldwide. With our
          customers, we deliver a wide range of payment choices, making
          transactions secure, simple, smart and accessible.
        </p>
        <p className="mr-22 ml-36 text-3xl">
          Our core payments and commercial and new payment flows, work so
          everyone, everywhere can participate in the digital economy on their
          own terms.
        </p>
        <p className="mr-22 ml-36 text-3xl">
          This combined with our value-added services, are responsible for
          acquiring, engaging, and retaining customers by managing fraud and
          risk, enhancing cybersecurity, and improving the digital payments
          experience.
        </p>
      </div>

      <div className="container mt-20 items-center justify-center space-y-4 text-center">
        <div>
          <h2 className="text-xl font-semibold">BUSINESS AND SOLUTIONS</h2>
          <h1 className="max-w-3xl text-6xl leading-tight font-bold">
            Together the possibilities are priceless
          </h1>
          <h2 className="mx-auto max-w-2xl text-center text-xl text-gray-600">
            Innovative solutions for a safer, smarter, digital economy.
          </h2>
        </div>
      </div>

      <div className="container mt-20 flex items-center justify-between space-y-4">
        {/* Kiri */}
        <div className="w-1/2 space-y-2">
          <Image
            src="/konten1.gif"
            alt="logo"
            width={500}
            height={100}
            className="mx-auto rounded-4xl"
          />
        </div>
        {/* Kanan */}
        <div className="w-1/2">
          <h2 className="ml-36 text-xl">Services</h2>
          <h1 className="ml-36 text-6xl leading-tight font-bold">
            Cybersecurity & Fraud Prevention
          </h1>
        </div>
      </div>

      <div className="container mt-20 flex items-center justify-between space-y-4">
        {/* Kiri */}
        <div className="w-1/2 space-y-2">
          <h2 className="ml-36 text-xl">Services</h2>
          <h1 className="ml-36 text-6xl leading-tight font-bold">
            Insights & Intelligence
          </h1>
        </div>
        {/* Kanan */}
        <div className="w-1/2 text-right">
          <Image
            src="/konten2.jpeg"
            alt="logo"
            width={500}
            height={100}
            className="mx-auto rounded-4xl"
          />
        </div>
      </div>

      <div className="container mt-20 flex items-center justify-between space-y-4">
        {/* Kiri */}
        <div className="w-1/2 space-y-2">
          <Image
            src="/konten3.jpeg"
            alt="logo"
            width={500}
            height={100}
            className="mx-auto rounded-4xl"
          />
        </div>
        {/* Kanan */}
        <div className="w-1/2">
          <h2 className="ml-36 text-xl">Solutions</h2>
          <h1 className="ml-36 text-6xl leading-tight font-bold">
            Consumer & Commercial Payments
          </h1>
        </div>
      </div>

      <div className="container mt-20 flex items-center justify-between space-y-4">
        {/* Kiri */}
        <div className="w-1/2 space-y-2">
          <h2 className="ml-36 text-xl">Services</h2>
          <h1 className="ml-36 text-6xl leading-tight font-bold">
            Open Finance
          </h1>
        </div>
        {/* Kanan */}
        <div className="w-1/2 text-right">
          <Image
            src="/konten4.gif"
            alt="logo"
            width={500}
            height={100}
            className="mx-auto rounded-4xl"
          />
        </div>
      </div>

      <div className="container mt-20 flex items-center justify-between space-y-4">
        {/* Kiri */}
        <div className="w-1/2 space-y-2">
          <Image
            src="/konten5.jpeg"
            alt="logo"
            width={500}
            height={100}
            className="mx-auto rounded-4xl"
          />
        </div>
        {/* Kanan */}
        <div className="w-1/2">
          <h2 className="ml-36 text-xl">Solutions</h2>
          <h1 className="ml-36 text-6xl leading-tight font-bold">
            Money Movement
          </h1>
        </div>
      </div>

      <div className="flec-col container mt-20 flex items-center justify-center space-y-4 text-center">
        <div>
          <h2 className="text-xl font-semibold">TESTIMONIALS</h2>
          <h1 className="max-w-3xl text-6xl leading-tight font-bold">
            Our Trusted Client
          </h1>
        </div>
      </div>

      <div className="container mx-auto grid grid-cols-3 gap-8 p-4">
        <div className="space-y-2 rounded-xl border p-8">
          <Image src="/charlesdarwin.jpg" alt="logo" width={500} height={300} />
          <p className="w-fit rounded-sm bg-purple-200 px-4 text-sm text-black">
            Testimonial
          </p>
          <h2 className="line-clamp-5 text-xl font-bold">
            “Partnering with Mastercard has been a game changer for our
            business. Their innovative digital payment solutions have enhanced
            our transaction efficiency and expanded our customer reach globally.
            The level of professionalism and support they provide is truly
            exceptional.”
          </h2>
          <p className="text-md">Charles Darwin</p>
        </div>

        <div className="space-y-2 rounded-xl border p-8">
          <Image src="/isaacnewton.jpg" alt="logo" width={500} height={300} />
          <p className="w-fit rounded-sm bg-purple-200 px-4 text-sm text-black">
            Testimonial
          </p>
          <h2 className="line-clamp-5 text-xl font-bold">
            “I’ve been a Mastercard user for several years, and the experience
            has always been seamless. From secure transactions to exclusive
            offers and global acceptance, Mastercard consistently delivers
            reliability and peace of mind in every purchase I make.”
          </h2>
          <p className="text-md">Isaac Newton</p>
        </div>

        <div className="space-y-2 rounded-xl border p-8">
          <Image src="/rene.jpg" alt="logo" width={500} height={300} />
          <p className="w-fit rounded-sm bg-purple-200 px-4 text-sm text-black">
            Testimonial
          </p>
          <h2 className="line-clamp-5 text-xl font-bold">
            “Our collaboration with Mastercard in advancing financial inclusion
            has significantly expanded access to financial services for
            underserved communities. Their technology-driven approach and
            commitment to sustainability align perfectly with our mission and
            values.”
          </h2>
          <p className="text-md">Rene Descartes</p>
        </div>
      </div>

      <div className="space-y-5">
        <Image
          src="/logo.png"
          alt="logo"
          width={100}
          height={500}
          className="mx-auto"
        />
        <h5 className="text-bold mx-auto justify-center text-center text-6xl">
          Connection is Priceless
        </h5>
      </div>
    </div>
  );
};

export default jumbotron;
