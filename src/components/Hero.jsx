import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { profile } from '../data/profile'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offsetTop = element.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-12">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Hai, Saya {''}
              <span className="text-primary-600 dark:text-primary-400">
                {profile.name}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 mb-6"
            >
              {profile.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              {profile.about}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                Lihat Proyek
                <ArrowRight className="w-5 h-5" />
              </button>
              
              {/* <button
                onClick={() => scrollToSection('contact')}
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                Hubungi Saya
                <Download className="w-5 h-5" />
              </button> */}
            </motion.div>
          </motion.div>

          {/* Image */}
<motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.4, duration: 0.6 }}
  className="flex-1 flex justify-center"
>
  <div className="relative">
    {/* Kotak, bukan lingkaran */}
    <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 overflow-hidden border-8 border-primary-600 dark:border-primary-400 shadow-2xl rounded-2xl">
      <img
        src="src/assets/projects/aziz.jpg"
        alt={profile.name}
        className="w-full h-full object-cover"
      />
    </div>

    {/* Efek dekorasi tetap */}
    <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-400 dark:bg-primary-600 rounded-full blur-2xl opacity-50 animate-pulse"></div>
    <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-400 dark:bg-purple-600 rounded-full blur-2xl opacity-50 animate-pulse delay-700"></div>
  </div>
</motion.div>

        </div>
      </div>
    </section>
  )
}

export default Hero