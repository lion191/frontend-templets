import Portals from "./portals";
import imgCo from "./assets/Cooper-Complex-2.jpeg";
import imgLi from "./assets/dykes-libary.jpg";
import imgCu from "./assets/cunningham_img.jpg";

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-800 via-blue-800 to-yellow-500">
      <h1 className="text-4xl text-white text-center m-4">
        CiCi Portal System
      </h1>
      <p className="text-white text-center mt-4 ease-in-out duration-300">
        This is where students will access department and building portals.
      </p>
      <div className="grid grid-cols-3 h-150 gap-10 items-center justify-center m-10">
        <Portals
          title="STEM Department"
          imageSrc={imgCo}
          description="Access the Science Department portal for resources, schedules, and updates."
        />
        <Portals
          title="Library"
          imageSrc={imgLi}
          description="Access the Library portal for resources, schedules, and updates."
        />
        <Portals
          title="Cunningham Hall"
          imageSrc={imgCu}
          description="Access the Cunningham Hall portal for resources, schedules, and updates."
        />
      </div>
    </div>
  );
}

export default HomePage;
