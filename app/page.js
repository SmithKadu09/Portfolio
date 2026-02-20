'use client'
import { motion, useScroll } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const fadeUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true },
}

export default function Page() {
  const router = useRouter()

  /* CURSOR GLOW */
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const move = (e) => setMouse({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  /* SCROLL PROGRESS */
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="overflow-x-hidden text-white bg-black"
    >
      {/* CURSOR GLOW */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-999 w-40 h-40 rounded-full bg-cyan-400/20 blur-3xl"
        animate={{ x: mouse.x - 80, y: mouse.y - 80 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      />

      {/* SCROLL BAR */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-cyan-400 z-999"
        style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
      />

      {/* HEADER */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur px-6 md:px-20 py-4 flex flex-col md:flex-row md:justify-between gap-4"
      >
        <h1 className="text-xl  font-semibold lg:text-2xl">Smith Kadu</h1>
        <nav className="flex flex-wrap gap-8 text-sm font-medium text-gray-300 lg:text-xl lg:gap-10">
          <a href="#about">About</a>
          <a href="#techstack">TechStack</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
      </motion.header>

      {/* HERO */}
      <section className="pt-40 mt-50 px-6 md:px-20 lg:mt-[-80]">
        <motion.h1
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-[22vw] sm:text-[18vw] md:text-[12vw] font-medium leading-[0.9]"
        >
          WEB
        </motion.h1>

        <motion.h1
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-[15vw] sm:text-[18vw] md:text-[12vw] font-medium leading-[0.9]"
        >
          DEVELOPER
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-45 text-gray-400 text-3xl md:text-5xl lg:mt-30"
        >
          <p>Building intelligent digital</p>
          <p>solutions with passion</p>
        </motion.div>
      </section>

      {/* ABOUT */}
      <motion.section id="about" className="mt-40 px-6 md:px-20 " {...fadeUp}>
        <h1 className="text-[18vw] md:text-[10vw] mb-14">About</h1>

        <div className="text-left space-y-4  ">
          <p className="text-xl text-gray-300 md:text-2xl">
            BCA (2nd year) student and aspiring full-stack + AI developer
          </p>
          <p className="text-lg text-gray-300 md:text-2xl">
            I build modern web apps using React, Node.js, Tailwind, and MongoDB
          </p>
          <p className="text-lg text-gray-300 md:text-2xl">
            and use AI tools to design, optimize, and innovate faster
          </p>
          <p className="text-lg text-gray-300 md:text-2xl">
            Looking for an internship to apply my combined Web + AI skillset in real projects
          </p>

        </div>

        <div className="mt-20 flex  lg:flex-row lg:gap-15  items-center  sm:text-left text-3xl ">
          <motion.ul
            whileHover={{ scale: 1.05 }}
            className=" text-sm flex flex-col gap-5 md:text-2xl lg:text-gray-500 font-bold text-gray-500 text-center "
          >
            <li>JavaScript</li>
            <li>React.js</li>
            <li>Express.js</li>
            <li>MongoDB</li>
            <li>Node.js</li>
            <li>HTML/CSS</li>
          </motion.ul>

          <motion.img
            src="./robot.png"
            alt="robot"
            className="w-40 md:w-95 opacity-90"
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          />

          <motion.ul
            whileHover={{ scale: 1.05 }}
            className="text-sm flex md:text-2xl flex-col gap-5 lg:text-gray-500 font-bold text-gray-500 text-center  "
          >
            <li>AI Operations</li>
            <li>Prompt Engineering</li>
            <li>Google Cloud</li>
            <li>Git</li>
            <li>GitHub</li>
            <li>C++</li>
          </motion.ul>
        </div>
      </motion.section>

      {/* TECH STACK */}
      <motion.section id="techstack" className="mt-40 px-6 md:px-20" {...fadeUp}>


        <h1 className="text-[18vw] md:text-[10vw] mb-20">TechStack</h1>


        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {[
            {
              title: 'Web Dev',
              items: [
                'HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'SQL',
              ],
            },
            {
              title: 'AI Ops',
              items: [
                'Prompt Engineering', 'ChatBot Development', 'Contextual Awareness',
                'Iteration & Experimentations', 'Evaluation and Feedback',
              ],
            },
            {
              title: 'Cloud & DevOps',
              items: [
                'Cloud Computing', 'DevOps', 'Automation', 'Project Development', 'Technical Research',
              ],
            },
          ].map((stack, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.04 }}
              whileTap={{
                scale: 0.96,
                boxShadow: '0px 0px 25px rgba(34,211,238,0.6)',
              }}
              animate={{ boxShadow: '0px 0px 0px rgba(0,0,0,0)' }}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border border-gray-700 rounded-2xl p-6 bg-black cursor-pointer"
            >
              <h2 className="text-2xl mb-6">{stack.title}</h2>
              <ul className="flex flex-wrap gap-3 text-sm text-gray-400">
                {stack.items.map((item) => (
                  <li
                    key={item}
                    className="border border-gray-700 rounded-full px-4 py-1 bg-gray-900"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* PROJECTS */}
      <motion.section id="projects" className="mt-40 px-6 md:px-20" {...fadeUp}>
        <h1 className="text-[18vw] md:text-[10vw] mb-20">Projects</h1>

        {/* PROJECT 1 */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid  xl:grid-cols-2 gap-16 mb-32"
        >
          <div className="text-gray-400 space-y-3">
            <h2 className="text-3xl md:text-5xl text-white">
              AI Concept Visualizer —
            </h2>
            <h2 className='text-2xl md:text-3xl text-white'>Full-Stack AI Web Application</h2>
            <button
              onClick={() =>
                router.push('https://aiconceptvisualizer-ksq4.vercel.app/')
              }
              className="mt-4 w-25 h-8 text-white bg-blue-600  rounded-lg font-medium hover:scale-105 transition"
            >
              Visit
            </button>
            <p className='lg:text-xl'>AI-powered concept to visual generation platform</p>
            <p className='lg:text-xl'>Built using Next.js, MongoDB, Node.js, Express</p>
            <p className='lg:text-xl'>Secure GitHub authentication with NextAuth</p>
            <p className='lg:text-xl'>Used Openrouter and Pollinations APIs</p>

            <ul className="flex flex-wrap gap-6 text-sm text-gray-500 pt-4">
              <li>NEXT.JS</li>
              <li>MONGO.DB</li>
              <li>NODE.JS</li>
              <li>EXPRESS.JS</li>
              <li>NEXTAUTH</li>
              <li>OPENROUTER API</li>
            </ul>
          </div>

          <motion.div whileHover={{ scale: 1.03 }} className="border border-gray-700 rounded-2xl p-4">
            <img src="./Smaria.png" className="rounded-xl" />
          </motion.div>
        </motion.div>

        {/* PROJECT 2 */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid xl:grid-cols-2 gap-16"
        >
          <motion.div whileHover={{ scale: 1.03 }} className="border border-gray-700 rounded-2xl p-4">
            <img src="./PP.png" className="rounded-xl" />
          </motion.div>

          <div className="text-gray-400 space-y-3">
            <h2 className="text-3xl md:text-5xl text-white">
              CycleFlow —
            </h2>
            <h2 className='text-2xl md:text-3xl text-white'>Full-Stack Web Application</h2>
            <button
              onClick={() => router.push('https://cycle-flow.vercel.app/')}
              className="mt-4 text-white w-32 h-10 bg-blue-600 rounded-lg font-medium hover:scale-105 transition"
            >
              Visit
            </button>
            <p className='lg:text-xl'>Full-stack period tracking & cycle prediction platform</p>
            <p className='lg:text-xl'>Google & GitHub OAuth authentication</p>
            <p className='lg:text-xl'>Node.js backend with MongoDB</p>
            <ul className="flex flex-wrap gap-6 text-sm text-gray-500 pt-4">
              <li>NEXT.JS</li>
              <li>MONGO.DB</li>
              <li>NODE.JS</li>
              <li>EXPRESS.JS</li>
              <li>NEXTAUTH</li>
              <li>GOOGLEAUTH</li>
            </ul>
          </div>
        </motion.div>
      </motion.section>

      {/* RESUME */}
      <motion.section id="resume" className="mt-40 px-6 md:px-20" {...fadeUp}>
        <h1 className=" text-center text-[18vw] md:text-[10vw] mb-10">Resume</h1>

        <div className='flex flex-col justify-center gap-6 items-center'>
          <div className='flex items-center gap-2'>
            <img src="./ebook.gif" alt="" width={25} height={25} />
            <span className="text-lg text-gray-600 md:text-xl">Get a comprehensive overview of my skills</span>
          </div>
          <div className='flex items-center gap-2'>
            <img src="./globe.gif" alt="" width={25} height={25} />
            <span className="text-lg text-gray-600 md:text-xl">AI & Web Development Experience</span>
          </div>
          <div className='flex items-center gap-2'>
            <img src="./rocket.gif" alt="" width={25} height={25} />
            <span className="text-lg text-gray-600 md:text-xl">Innovative Project Portfolio</span>
          </div>



          <div className='w-[30vh] h-[40vh] lg:w-[30vh] lg:h-[35vh] border border-gray-700 rounded-2xl p-4 flex flex-col justify-center gap-10 lg:gap-8  items-center'>

            <div className='flex flex-col gap-4 justify-center items-center'>
              <h1 className='text-xl mt-7   md:text-2xl md:m-2'>My Resume</h1>
              <span className='text-sm text-gray-600'>Last Updated : 25 DEC</span>
              <div className='border lg:w-30 bg-blue-950  border-gray-700 w-20 h-20 rounded-2xl flex items-center justify-center'>
                <img src="./document.gif" alt="" width={50} height={50} />
              </div>
            </div>
            <a
              href="./SMITHRESUME.pdf"
              className="inline-block bg-blue-600 w-40 h-10 text-center p-2 lg:w-40 lg:h-30 lg:p-2 rounded-lg font-semi hover:scale-105 transition"
            >
              Download Resume
            </a>
          </div>
        </div>

      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        className="mt-40 mb-40 px-6 md:px-20 text-center"
        {...fadeUp}
      >
        <h1 className="text-[18vw] md:text-[10vw] mb-10">Let's Connect</h1>
        <div className="flex flex-col md:flex-row justify-center gap-20 text-gray-400">
          <div>
            <span className='text-white font-semibold'>Email</span>
            <p className="">smithkadu009@gmail.com</p>
          </div>
          <div>
            <span className='text-white font-semibold'>LinkedIn</span>
            <a
              href="https://linkedin.com/in/smith-kadu-96a29b334"
              className="text-white block hover:underline">
              View Profile
            </a>
          </div>
          <div>
            <span className='text-white font-semibold'>GitHub</span>
            <a
              href="https://github.com/SmithKadu09"
              className="text-white block hover:underline">
              Visit
            </a>
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}
