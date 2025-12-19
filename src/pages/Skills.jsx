import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import SkillList from '../components/SkillList'
import { profile } from '../data/profile'

const Skills = () => {
  return (
    <>
      <Helmet>
        <title>Keahlian - {profile.name}</title>
        <meta name="description" content="Daftar keahlian dan teknologi yang saya kuasai" />
      </Helmet>

      <section className="min-h-screen pt-24 pb-16 bg-white dark:bg-gray-900">
        <div className="container-custom">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="section-title">Keahlian Saya</h1>
            <p className="section-subtitle max-w-2xl mx-auto">
              Berikut adalah berbagai teknologi dan tools yang saya kuasai dalam pengembangan web
            </p>
          </motion.div>

          {/* Skills Grid */}
          <SkillList skills={profile.skills} />

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="card p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Terus Belajar & Berkembang
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Saya selalu antusias untuk mempelajari teknologi baru dan meningkatkan keahlian yang sudah ada. 
                Dunia teknologi terus berkembang, dan saya berkomitmen untuk tetap update dengan tren terkini.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Skills