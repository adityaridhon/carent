import React from "react";
import Image from "next/image";

const HeaderTitle = ({
  title,
  subTitle,
}: {
  title: string;
  subTitle: string;
}) => {
  return (
    <header className="relative h-72 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={"/hero.jpg"}
          alt="Header Image"
          layout="fill"
          className="object-cover object-center w-full h-full"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
      </div>
      <div className="caption relative flex flex-col justify-center items-center h-72 text-center text-white pt-14">
        <h1 className="text-4xl font-bold leading-tight">{title}</h1>
        <p className="text-xl font-medium text-gray-400">{subTitle}</p>
      </div>
    </header>
  );
};

export default HeaderTitle;
