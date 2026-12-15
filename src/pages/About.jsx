
import myImage from '../assets/bubu.png'
import { ChevronsLeftRight } from "lucide-react"

const About = () => {
  return (
    <section className="lg:px-24 lg:mt-30">
        <hr className="text-gray-300"/>
        <h1 className="font-bodoni-moda lg:mt-10 lg:font-bold lg:text-6xl">A little about me.</h1>

        <div className="lg:flex lg:justify-between mt-10"> 
            <div className="lg:w-125 lg:h-107.5 lg:px-4 lg:border border-gray-300 lg:bg-[#efeeea] rounded-lg">
                <img className="mt-4 w-122.5 h-100 rounded-md" src={myImage} alt="image" />
                <h3 className="mt-10 font-source-code-pro text-gray-500 text-sm">Kehinde Yusuf</h3>
                <hr className="text-gray-300"/>
            </div>

            <div>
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

        <section className="lg:mt-30">
            <h1 className="font-bodoni-moda lg:text-5xl lg:font-bold">Tools, craft and disciplines.</h1>

            <section className="lg:mt-14 lg:flex lg:items-center lg:gap-38">
                <div className="lg:flex lg:gap-4">
                    <span className="lg:text-blue-700"><ChevronsLeftRight className="text-3xl" /></span>
                    <div>
                        <h2 className="font-bodoni-moda lg:text-2xl lg:font-medium">Frontend Development</h2>
                        <p className="font-raleway text-gray-500 mt-2 lg:max-w-md">Core languages and frameworks for resilient, accessible web interfaces.</p>
                    </div>
                </div>
                <div>
                    <ul className="font-source-code-pro flex gap-3">
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">HTML</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">CSS</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">JavaScript</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">TypeScript</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">React</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Next.js</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Tailwind CSS</li>
                    </ul>
                </div>  
            </section>
            <hr className="mt-5 text-gray-300" />  

            <section className="lg:mt-10 lg:flex lg:items-center lg:lg:gap-38">
                <div className="lg:flex lg:gap-4">
                    <span className="lg:text-blue-700"><ChevronsLeftRight className="text-3xl" /></span>
                    <div>
                        <h2 className="font-bodoni-moda lg:text-2xl lg:font-medium">Backend & Integration</h2>
                        <p className="font-raleway text-gray-500 mt-2 lg:max-w-md">Server-side fundamentals for connecting data, auth, and full-stack workflows.</p>
                    </div>
                </div>
                <div>
                    <ul className="font-source-code-pro flex gap-3">
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Node.js</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Express.js</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">MongoDB</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">REST APIs</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Authentication</li>
                    </ul>
                </div>   
            </section>
            <hr className="mt-5 text-gray-300" />

             <section className="lg:mt-10 lg:flex lg:items-center lg:lg:gap-38">
                <div className="lg:flex lg:gap-4">
                    <span className="lg:text-blue-700"><ChevronsLeftRight className="text-3xl" /></span>
                    <div>
                        <h2 className="font-bodoni-moda lg:text-2xl lg:font-medium">Tools & Workflow</h2>
                        <p className="font-raleway text-gray-500 mt-2 lg:max-w-md">Daily environment for version control, API testing, and design handoff.</p>
                    </div>
                </div>
                <div>
                    <ul className="font-source-code-pro flex gap-3">
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Git</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Github</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Figma</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Postman</li>
                    </ul>
                </div>   
            </section>
            <hr className="mt-5 text-gray-300" />

            <section className="lg:mt-10 lg:flex lg:items-center lg:lg:gap-38">
                <div className="lg:flex lg:gap-4">
                    <span className="lg:text-blue-700"><ChevronsLeftRight className="text-3xl" /></span>
                    <div>
                        <h2 className="font-bodoni-moda lg:text-2xl lg:font-medium">Design & Creative</h2>
                        <p className="font-raleway text-gray-500 mt-2 lg:max-w-md">Visual system thinking that bridges Figma exploration and production UI.</p>
                    </div>
                </div>
                <div>
                    <ul className="font-source-code-pro flex gap-3">
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">UI Design</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Responsive Design</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">User Experience</li>
                    </ul>
                </div>   
            </section>
            <hr className="mt-5 text-gray-300" />

            <section className="lg:mt-10 lg:flex lg:items-center lg:lg:gap-38">
                <div className="lg:flex lg:gap-4">
                    <span className="lg:text-blue-700"><ChevronsLeftRight className="text-3xl" /></span>
                    <div>
                        <h2 className="font-bodoni-moda lg:text-2xl lg:font-medium">Technical Writing</h2>
                        <p className="font-raleway text-gray-500 mt-2 lg:max-w-md">Turning complex architectural decisions into clear, teachable prose.</p>
                    </div>
                </div>
                <div>
                    <ul className="font-source-code-pro flex gap-3">
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">API Documentation</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Developer Tutorial</li>
                        <li className="text-sm font-medium px-3 py-1 border border-gray-300 rounded-full bg-white">Technical Articles</li>
                    </ul>
                </div>   
            </section>
            <hr className="mt-5 text-gray-300" />
        </section>
    </section>
  )
}

export default About
