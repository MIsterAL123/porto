import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Github, Linkedin, Instagram, Twitter } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import { profile } from '../data/profile'

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: profile.email,
      link: `mailto:${profile.email}`,
    },
    {
      icon: Phone,
      label: 'Telepon',
      value: profile.phone,
      link: `tel:${profile.phone}`,
    },
    {
      icon: MapPin,
      label: 'Lokasi',
      value: profile.location,
      link: null,
    },
  ]

  const socialIcons = {
    Github: Github,
    Linkedin: Linkedin,
    Instagram: Instagram,
    Twitter: Twitter,
  }

  return (
    <>
      <Helmet>
        <title>Kontak - {profile.name}</title>
        <meta name="description" content="Hubungi saya untuk kolaborasi atau pertanyaan" />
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
            <h1 className="section-title">Hubungi Saya</h1>
            <p className="section-subtitle max-w-2xl mx-auto">
              Punya pertanyaan atau ingin bekerja sama? Jangan ragu untuk menghubungi saya!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="card p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Informasi Kontak
                </h2>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400">
                        <info.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                          {info.label}
                        </div>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-gray-900 dark:text-white font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-gray-900 dark:text-white font-medium">
                            {info.value}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="card p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Media Sosial
                </h2>
                <div className="flex gap-4 flex-wrap">
                  {profile.socials.map((social, index) => {
                    const Icon = socialIcons[social.icon] || Github
                    return (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-primary-600 dark:hover:bg-primary-600 hover:text-white text-gray-700 dark:text-gray-300 transition-all transform hover:scale-105"
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{social.label}</span>
                      </a>
                    )
                  })}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact