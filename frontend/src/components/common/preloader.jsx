import { useEffect, useState } from "react";
import "/src/assets/css/preloader.css";

function Preloader() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preload ${loaded ? "loaded" : ""}`}>
      <div className="circle"></div>
      <p className="text">Maison D&E</p>
    </div>
  );
}

export default Preloader;
