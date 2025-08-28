import Image from "next/image";
import Link from "next/link";
import { IoPeopleOutline } from "react-icons/io5";
import { Button } from "@/components/ui/button";

const Card = () => {
  return (
    <div className="bg-white rounded-lg shadow transition-all duration-150 hover:shadow-sm">
      <div className="h-[250px] w-auto rounded-t-lg relative">
        <Image
          src="/hero.jpg"
          alt="Car"
          layout="fill"
          className="object-cover object-center rounded-t-lg w-full h-full"
        />
      </div>
      <div className="p-8">
        <h4 className="text-2xl font-medium">
          <Link href="#" className="text-lg font-semibold">
            Mitsubishi Xpander
          </Link>
        </h4>
        <h4 className="text-2xl font-medium mb-7">
          <span className="font-semibold text-gray-600">Rp. 2.000.000</span>
          <span className="text-gray-400 text-sm">/day</span>
        </h4>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <IoPeopleOutline className="text-gray-400" />
            <span className="text-gray-600">7 People</span>
          </div>
          <Link href="#">
            <Button>Book Now</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
