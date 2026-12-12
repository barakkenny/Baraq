import React from 'react'
import myImage from '../assets/bubu.png'

const About = () => {
  return (
    <section className="lg:px-24 lg:mt-30">
        <hr className="text-gray-300"/>
        <h1 className="font-bodoni-moda lg:mt-10 lg:font-bold lg:text-6xl">A little about me.</h1>

        <div className="lg:flex lg:justify-between mt-10"> 
            <div className="lg:w-[500px] lg:h-[430px] lg:px-4 lg:border-1 border-gray-300 lg:bg-[#efeeea] rounded-lg">
                <img className="mt-4 w-[490px] h-[400px] rounded-md" src={myImage} alt="image" />
            </div>

            <div className="">
                <h3 className="font-bodoni-moda lg:font-normal lg:text-3xl lg:max-w-2xl lg:leading-9">I'm a frontend engineer and technical writer who cares deeply about the space where clean engineering meets quiet, legible design.</h3>
                <p className="text-gray-500 font-raleway lg:mt-6 lg:max-w-2xl lg:text-lg lg:leading-7">
                    Over the last five years, I have helped product teams build resilient web applications, maintain scalable design systems, and write documentation that respects the reader's time. Whether I am refining a keyboard focus ring in React or breaking down TypeScript generics in an essay, my goal is the same: make complex systems feel effortless.
                </p>

                <div className="font-raleway lg:mt-8 lg:flex lg:items-center lg:gap-4">
                    <div className="w-0.5 h-16 bg-blue-500"></div>
                    <div className="italic lg:max-w-xl">"Good software should read like a well-edited publication—clear hierarchy, honest pacing, and zero wasted motion."</div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default About
