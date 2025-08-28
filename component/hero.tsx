import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <div className="relative h-screen text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={"/hero.jpg"}
          layout="fill"
          alt="Hero Image"
          className="object-cover w-full h-full object-center"
        />
        <div className="absolute inset-0 bg-black opacity-70"></div>
      </div>
      <div className="relative flex flex-col justify-center items-center h-full text-center px-4">
        <h1 className="text-6xl capitalize font-extrabold leading-tight">
          Rent your needs now
        </h1>
        <p className="mt-2 mb-4 text-lg text-gray-300">
          Rent our car for your next adventure.
        </p>
        <Link href={"/car"}>
          <Button size={"lg"}>Rent Now</Button>
        </Link>
      </div>
    </div>
  );
};

export default Hero;
