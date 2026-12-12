import "../index.css"

const Navbar = () => {
  return (
    <section className="sticky top-0 z-50 w-full bg-[#F8F7F3]">
    <nav className="px-30 py-4 flex lg:items-center lg:justify-between">
      <div>
        <h1 className="font-raleway hover:text-[#3157E8] lg:font-medium lg:text-lg">
            KEHINDE YUSUF      
        </h1>
        <span className="text-sm text-gray-600 font-source-code-pro">Frontend Engineer $ Technical Writer</span>
      </div>

      <div className="font-raleway">
        <ul className="flex items-center justify-between gap-10">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#project">Project</a></li>
            <li><a href="#blog">Blog</a></li>
        </ul>
      </div>

    
    </nav>
    <hr className="text-gray-200"/>
    </section>
  )
}

export default Navbar
