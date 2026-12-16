

const ProjectComponent = ({image, title, description, livePreview, github}) => {
    return(
        <section className="lg:mt-8">
        <div className="lg:flex lg:items-center lg:gap-10">

          <div className="border border-gray-300 p-4 rounded-md">
            <img className="lg:w-110 lg:h-80" src={image} alt={title} />
            <div>
              <h2>Lumen Studio</h2>
            </div>
          </div>

        </div>
      </section>
    )
}

export default ProjectComponent