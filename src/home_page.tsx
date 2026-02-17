import Portals from "./portals";
import imgSoon from "./assets/comingSoon.webp";
import app from "./firebaseConfig";
import { getDatabase, ref, get } from "firebase/database";
import { useState, useEffect } from "react";

function HomePage() {
  type Building = {
    name: string;
    description: string;
  };

  let [buildings, setBuildings] = useState<Building[]>([]);

  const fetchData = async () => {
    const db = getDatabase(app);
    const dbRef = ref(db, "Buildings");
    const snapshot = await get(dbRef);
    if (snapshot.exists()) {
      setBuildings(Object.values(snapshot.val()));
    } else {
      console.log("error");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-800 via-blue-800 to-yellow-500">
      <h1 className="text-4xl text-white text-center m-4">
        CiCi Portal System
      </h1>
      <p className="text-white text-center mt-4 ease-in-out duration-300">
        This is where students will access department and building portals.
      </p>
      <div className="grid grid-cols-3 h-150 gap-10 items-center justify-center m-10">
        {buildings.map((building) => (
          <Portals
            title={building.name}
            imageSrc={imgSoon}
            description={building.description}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
