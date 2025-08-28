import Link from "next/link";
import Image from "next/image";
import Navlink from "@/component/navbar/navlink";

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 bg-white shadow z-50">
      <div className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between py-5 px-10">
        <Link href="/">
          <Image src="/logo.png" alt="Logo" width={50} height={50} />
        </Link>
        <Navlink />
      </div>
    </div>
  );
};

export default Navbar;
