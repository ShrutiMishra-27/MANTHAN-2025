import { motion } from 'framer-motion'
import Countdown from './parts/Countdown' // Corrected Path
import { FEST } from '../data/config'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center">
      <div className="absolute inset-0 bg-grid bg-[size:40px_40px] opacity-20 pointer-events-none"></div>
      <div className="container-max relative pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:.7}}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              {FEST.name}
              <span className="block mt-2 text-primary-400">{FEST.tagline}</span>
            </motion.h1>
            <p className="mt-4 text-slate-300 text-lg">
              Organized by <span className="font-semibold">DISHA – The Guidance</span> |
              <span className="ml-2">{FEST.dates}</span>
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#events" className="bg-primary-600 hover:bg-primary-500 hover:scale-105 transition-all ease-in-out px-6 py-3 rounded-2xl font-medium">
                Register Now
              </a>
              <a href="/about/manthan" className="glass px-6 py-3 rounded-2xl font-medium">Learn More</a>
            </div>

            <div className="mt-10">
              <Countdown />
            </div>
          </div>

          <motion.div
            initial={{opacity:0, scale:.95}} animate={{opacity:1, scale:1}} transition={{duration:.6, delay:.1}}
            className="glass rounded-3xl p-6 lg:p-10 floating-card">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-700 to-cyan-600 flex items-center justify-center">
              <img src="assets/heroimage.png" alt="" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
