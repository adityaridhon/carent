import Hero from "@/component/hero";
import Main from "@/component/main";

export default function Home() {
  return (
    <div>
      <Hero />
      <div className="max-w-6xl mx-auto text-center my-10">
        <h3 className="font-bold text-5xl">Our Car</h3>
        <p className="mt-4 text-gray-600">
          Choose from a wide range of vehicles to suit your needs.
        </p>
      </div>
      <Main />
    </div>
  );
}
