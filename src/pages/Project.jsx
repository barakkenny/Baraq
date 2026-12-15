import skyscraper from "../assets/skyscraper.webp"

const Project = () => {
  return (
    <section className="lg:px-24 lg:mt-14">
      <h1 className="font-bodoni-moda lg:font-bold lg:text-6xl">Projects.</h1>

      <section className="lg:mt-8">
        <div className="lg:flex lg:p-3 lg:w-1/3 lg:h-110 border border-gray-300 rounded-lg bg-white">
            <img className="lg:w-110 lg:h-100" src={skyscraper} alt="building" />

        </div>
      </section>
    </section>
  )
}

export default Project
