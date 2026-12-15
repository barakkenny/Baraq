import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Project from './pages/Project';

function App() {
  return ( 
      <section className="w-full bg-[#F8F7F3] pb-8">
        <section id="home">
          <Home /> 
        </section>
        <section id="about">
          <About /> 
        </section>
        <section id="project">
          <Project /> 
        </section>
        
      </section>
  )
}

export default App
