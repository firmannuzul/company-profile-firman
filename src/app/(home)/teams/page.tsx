// "use client";

// import Navbar from "@/components/Navbar";
// import axios from "axios";
// import Image from "next/image";
// import { useEffect, useState } from "react";

// const page = () => {
//   const [email, setEmail] = useState<string>("");
//   const [picture, setPicture] = useState<string>("");
//   const [name, setName] = useState<string>("");

//   const getRandomUser = async () => {
//     try {
//       const randomUser = await axios.get("https://randomuser.me/api/");
//       setEmail(randomUser.data.results[0].email);
//       setPicture(randomUser.data.results[0].picture.large);
//       setName(
//         `${randomUser.data.results[0].name.first} ${randomUser.data.results[0].name.last}`,
//       );
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getRandomUser();
//   }, []);

//   return (
//     <div>
//       <Navbar />
//       <h5 className="container mx-auto justify-baseline p-4 text-6xl">
//         Our Team
//       </h5>
//       {picture && (
//         <div className="flex items-center justify-center p-4">
//           <Image
//             src={picture}
//             alt="Random User"
//             width={500}
//             height={500}
//             className="rounded-full"
//           />
//         </div>
//       )}

//       <div className="mx-auto space-y-3">
//         <h2 className="items-center justify-center text-center text-5xl">
//           {name}
//         </h2>
//         <p className="items-center justify-center text-center text-xl">
//           Software Engineer
//         </p>
//         <p className=" mx-auto container items-center justify-center text-center text-xl">
//           Passionate Software Engineer with a strong background in building
//           scalable web applications and clean, efficient code. Experienced in
//           modern frameworks, API integration, and solving complex technical
//           problems with a user-focused mindset.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default page;

"use client";

import { Footer } from "@/components/footer";
import Navbar from "@/components/Navbar";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";

const Page = () => {
  const [users, setUsers] = useState<any[]>([]);

  const getRandomUsers = async () => {
    try {
      const response = await axios.get("https://randomuser.me/api/?results=6");
      setUsers(response.data.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRandomUsers();
  }, []);

  return (
    <div>
      <Navbar />
      <h5 className="container mx-auto justify-baseline p-4 text-center text-6xl">
        Our Team
      </h5>

      <div className="container mx-auto grid grid-cols-1 gap-10 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user, index) => (
          <div
            key={index}
            className="rounded-2xl p-6 text-center shadow-lg transition hover:scale-105"
          >
            <Image
              src={user.picture.large}
              alt={`${user.name.first} ${user.name.last}`}
              width={200}
              height={200}
              className="mx-auto rounded-full"
            />
            <h2 className="mt-4 text-2xl font-semibold">
              {user.name.first} {user.name.last}
            </h2>
            <p className="text-lg text-gray-600">Software Engineer</p>
            <p className="mt-2 text-gray-500">
              Passionate Software Engineer with a strong background in building
              scalable web applications and clean, efficient code. Experienced
              in modern frameworks, API integration, and solving complex
              technical problems with a user-focused mindset.
            </p>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Page;
