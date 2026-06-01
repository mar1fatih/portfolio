import Portfolio from "./portfolio.jsx";
import Header from "./header.jsx";
import Footer from "./footer.jsx";
import { Routes, Route } from "react-router-dom";
import FastWeather from "./projects/fastweather.jsx";
import About from "./about.jsx";
import BrainTeaser from "./projects/brainteaser.jsx";
import ToDoList from "./projects/todolist.jsx";
import Memento from "./projects/memento.jsx";


function App() {

  const items = [
    {name: "Memento", url: "src/assets/memento.png", description: "An online gallery where you can save your memories", BGColor: 'hsla(186, 66%, 60%, 1.00)', BGSize: '500px', hover: 'h800', alt: 'src/assets/memento.png', page: '/memento'},
    {name: "FastWeather", url: "src/assets/fastweather.png", description: "Efficient lightweight weather web app", BGColor: 'hsl(0, 0%, 0%)', BGSize: '500px', hover: 'h600', alt: 'src/assets/fastweather.png', page: '/fastweather'},
    {name: "BrainTeaser", url: "src/assets/brainteaser.png", description: "Trivia quiz web app", BGColor: 'hsl(271, 98%, 62%)', BGSize: '500px', hover: 'h600', alt: 'src/assets/brainteaser.png', page: '/brainteaser'},
    {name: "ToDoList", url: "src/assets/todolist.jpeg", description: "Interactive To-Do List application", BGColor: 'hsl(247, 90%, 92%)', BGSize: null, hover: 'h800', alt: 'src/assets/todolist_hover.jpeg', page: '/todolist'},
  ]

  return (
    <>
    <link href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700&display=swap" rel="stylesheet"></link>
    <Header />
    <Routes>
      <Route path="/" element={<Portfolio projects={items}/>}/>
      <Route path="/about" element={<About />}/>
      <Route path="/memento/" element={<Memento project={items[0]}/>}/>
      <Route path="/fastweather/" element={<FastWeather project={items[1]}/>}/>
      <Route path="/brainteaser" element={<BrainTeaser project={items[2]} />} />
      <Route path="/todolist" element={<ToDoList project={items[3]}/>}/>
    </Routes>
    <Footer />
    </>
  )
}

export default App
