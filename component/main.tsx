import Card from "@/component/card";

const Main = () => {
  return (
    <div className="max-w-screen-xl mx-auto py-6 pb-20 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
};

export default Main;
