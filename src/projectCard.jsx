import React, { useState } from 'react';


function ProjectCard({project}) {


  const [isHovered, setIsHovered] = useState(false);


  const styles = {
    backgroundImage: isHovered ? `url(${project.alt})`: `url(${project.url})`,
    backgroundColor: project.BGColor,
    fontSize: isHovered ? "15px": "0px",
  }

  function hover() {
    setIsHovered(c => !c);
  }

  function redirectHandle() {
    window.location.href = project.page;
  }

  const clsName = "project-container " + project.hover;
  return (
    <div className={clsName} style={styles} onMouseEnter={hover} onMouseLeave={hover} onClick={redirectHandle}>
        <div className="project-name">
          <h1>{project.name}</h1>
          <h2>{project.description}</h2>
        </div>
    </div>
  );
}

export default ProjectCard;