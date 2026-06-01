import Presentation from "./presentation.jsx";
import Projects from "./projects.jsx";


function Portfolio({projects}) {


  return (
    <>
        <Presentation />
        <Projects projects={projects} />
    </>
  );
}

export default Portfolio;