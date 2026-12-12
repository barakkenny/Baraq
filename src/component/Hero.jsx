import React from 'react';
import myImage from '../assets/bubu.png'
import { ArrowDown } from "lucide-react";


const Hero = () => {
  return (
    <section className="lg:flex lg:items-center lg:justify-between gap-4 lg:px-30 lg:mt-16">
    <div>
      <h4 className="font-source-code-pro bg-white px-3 py-1 inline flex border-1 border-gray-300 rounded-full">
        <span className="w-3 h-3 rounded-full bg-green-500 shrink-0"></span>
        Open to Frontend opportunities & technical writing role</h4>
      <h1 className="font-bodoni-moda font-bold lg:text-6xl lg:mt-8 lg:max-w-3xl lg:leading-17">
        Building digital experiences with code, creativity and curiosity.
      </h1>

      <p className="font-raleway lg:mt-8 lg:text-lg lg:leading-7 lg:max-w-2xl">
        I'm Kehinde Yusuf, a frontend engineer and technical writer passionate about building thoughtful digital products and making complex technical ideas easier to understand.
      </p>

      <div className="flex gap-7 lg:mt-6 font-raleway text-md">
        <button className="flex gap-4 bg-blue-700 hover:bg-[#3157E8] text-white rounded shadow-[5px_5px_0px_black] lg:px-4 lg:py-3 lg:font-medium">Explore My Work
            <span><ArrowDown /></span>
        </button>
        <button className="border-1 rounded lg:px-4 lg:py-3 shadow-[5px_5px_0px_black] lg:font-medium">Let's Talk</button>
      </div>
    </div>

    <div className="lg:font-source-code-pro lg:px-4 lg:py-2 lg:border-1 border-gray-300 lg:bg-[#efeeea] lg:w-[380px] lg:h-[370px] lg:rounded-xl">
      <h2 className="text-[#3157E8]">FRONTEND ENGINEER</h2>
      <hr className="mt-1 text-gray-300"/>

      <div>
        <img className="mt-4 w-[350px] h-[300px] rounded-lg" src={myImage} alt="image" />
      </div>
    </div>

    </section>
  )
}

export default Hero
