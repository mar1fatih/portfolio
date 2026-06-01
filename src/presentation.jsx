import { useCallback, useEffect, useRef, useState } from "react";
import { ReactTyped } from "react-typed";

function Presentation() {

  const [fadeIn, setFadeIn] = useState(false);

  function photoClickHandler() {
    window.location.href = "/about";
  }

  const observer = useRef();
  const visible = useCallback(ele => {
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setFadeIn(true);
      }
      if (!entries[0].isIntersecting) {
        setFadeIn(false);
      }
    });
    if (ele) observer.current.observe(ele);
  }, []);

  return (
    <div className="presentation" style={{ opacity: fadeIn ? 10 : 0 }} ref={visible}>
        <div className="text">
          <ReactTyped
            strings={[
              "<h1>Hello, I'm MAROUANE</h1><p>I'm a Passionate fullstack developer with a focus on designing scalable, efficient systems and APIs.</p>"
            ]}
            typeSpeed={20}
            showCursor={false}
          />
        </div>
        <div className="portfolio-photo" onClick={photoClickHandler}></div>
    </div>
  );
}

export default Presentation;