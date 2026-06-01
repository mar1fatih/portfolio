import ProjectCard from "./projectCard.jsx";
import { useEffect, useState, useCallback, useRef } from "react";


function Projects({projects}) {

  const [fadeIn, setFadeIn] = useState(false);

  const observer = useRef();
  const visible = useCallback(ele => {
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

  useEffect(() => {
    console.log(fadeIn);
  }, [fadeIn]);

  const projectsList = projects.map((project, index) =>
    <ProjectCard project={project} key={index}/>);

  return (
    <div id="projects">
      <h1 className="projects-heading">Projects</h1>
      <div className="projectsList" ref={visible} style={{
        opacity: fadeIn ? 10 : 0,
        transition: 'opacity 1s ease-in',
      }}>
        {projectsList}
      </div>
    </div>
  );
}

export default Projects;