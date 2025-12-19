import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import ExperienceCard from '../components/ExperienceCard'
import { profile } from '../data/profile'

const Experience = () => {
  return (
    <>
      <Helmet>
        <title>Pengalaman - {profile.name}</title>
        <meta name="description" content="Pengalaman kerja dan riwayat profesional saya" />
      </Helmet>

      <section className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="section-title">Pengalaman Kerja</h1>
            <p className="section-subtitle max-w-2xl mx-auto">
              Perjalanan karir saya dalam dunia pengembangan web dan teknologi
            </p>
          </motion.div>

          {/* Experience Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {profile.experiences.map((experience, index) => (
              <ExperienceCard key={index} experience={experience} index={index} />
            ))}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            <div className="card p-6 text-center bg-white dark:bg-gray-800">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                3+
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                Tahun Pengalaman
              </div>
            </div>

            <div className="card p-6 text-center bg-white dark:bg-gray-800">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                20+
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                Proyek Selesai
              </div>
            </div>

            <div className="card p-6 text-center bg-white dark:bg-gray-800">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                15+
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                Klien Puas
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Experience