import { useEffect, useState } from "react";


function FastWeather({project}) {

  const [fade, setFade] = useState(true);
  const [fade2, setFade2] = useState(true);

  useEffect(() => {
    setFade(false);
    setTimeout(() => {
      setFade2(false);
    }, 500);
  }, []);

  return (
    <div className="fastweather-page">
        <div className="fastweather-page-title">
          <h1 className="t1" style={{
            opacity: fade ? 0 : 10,
            transition: 'opacity 0.5s ease-in',
          }}
          >FAST</h1><h1 className="t2" style={{
            opacity: fade2 ? 0 : 10,
            transition: 'opacity 0.5s ease-in',
          }}>WEATHER</h1>
        </div>
        <div className="fastweather-page-home-photo"></div>
    </div>
  );
}
export default FastWeather;