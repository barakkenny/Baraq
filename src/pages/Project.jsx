import ProjectComponent from "../component/ProjectComponent"
import skyscraper from "../assets/skyscraper.webp"

const Project = () => { 

  return (
    <section className="lg:px-24 lg:mt-14">
      <h1 className="font-bodoni-moda lg:font-bold lg:text-6xl">Projects.</h1>

      <ProjectComponent image={skyscraper} title="Atlas Design System" description="This is a new project" livePreview="Live Preview" github="GitHub"/>
    </section>
  )
}

export default Project
