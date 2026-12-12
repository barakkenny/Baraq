import './App.css'
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return ( 
      <section className="w-full bg-[#F8F7F3] pb-8">
        <section id="home">
          <Home /> 
          <About />
        </section>
        
      </section>
  )
}

export default App
