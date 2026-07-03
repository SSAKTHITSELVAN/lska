import { useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

import heroImg from './assets/kungfu-group-pose-outdoor.jpeg'
import swordImg from './assets/sword-training-blue-uniform.jpeg'
import groupTraining from './assets/silambam-group-stance-training.jpeg'
import schoolGroup from './assets/school-martial-arts-group-photo.jpeg'
import championshipImg from './assets/silambam-championship-trophy-winners.jpeg'
import teamImg from './assets/tiruppur-kumaran-silambam-team.jpeg'
import swordLow from './assets/sword-low-stance-blue-uniform.jpeg'
import certificatesImg from './assets/students-certificates-group-outdoor.jpeg'
import awardImg from './assets/award-ceremony-plaque-presentation.jpeg'
import kidsImg from './assets/kids-belt-certificate-ceremony-indoor.jpeg'
import masterImg from './assets/kungfu-fighting-stance-portrait.jpeg'

import './App.css'

function AnimatedSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = ['Home', 'About', 'Programs', 'Gallery', 'Reviews', 'Contact']

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md shadow-2xl' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="#home"
          className="text-xl font-bold text-white tracking-wide"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-red-500">LSKA</span> Academy
        </motion.a>

        <div className="hidden md:flex gap-8">
          {links.map((link, i) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-gray-300 hover:text-red-400 transition-colors text-sm font-medium uppercase tracking-wider"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
            >
              {link}
            </motion.a>
          ))}
        </div>

        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          className="md:hidden bg-black/95 backdrop-blur-md px-6 pb-6"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
        >
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="block py-3 text-gray-300 hover:text-red-400 text-sm uppercase tracking-wider"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="LSKA Academy" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-red-400 text-sm md:text-base uppercase tracking-[0.3em] mb-4 font-medium">Tiruppur | Since 2003 | Regd. 156/2015 — All India Federation</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Legendary Shaolin<br />
            <span className="text-red-500">Kung-Fu Academy</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Empowering students through traditional martial arts, self-defence, discipline, and holistic development for over two decades.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <a href="#contact" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-wider transition-all hover:scale-105 shadow-lg shadow-red-600/30">
            Join Now
          </a>
          <a href="#programs" className="border-2 border-white/30 hover:border-red-400 text-white px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-wider transition-all hover:scale-105">
            Explore Programs
          </a>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-red-400">20+</p>
            <p className="text-gray-400 text-xs uppercase tracking-wider mt-1">Years</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-red-400">1000+</p>
            <p className="text-gray-400 text-xs uppercase tracking-wider mt-1">Students</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-red-400">7+</p>
            <p className="text-gray-400 text-xs uppercase tracking-wider mt-1">Disciplines</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-24 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <p className="text-red-400 text-sm uppercase tracking-[0.2em] mb-3 text-center font-medium">About the Master</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Master P. Sugumar</h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection delay={0.2}>
            <div className="relative">
              <img src={masterImg} alt="Master P. Sugumar" className="rounded-2xl shadow-2xl w-full object-cover aspect-[3/4]" />
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-red-500/30 rounded-2xl -z-10" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                A dedicated martial arts instructor with over two decades of experience in training students of all ages. Since 2003, Master Sugumar has been committed to preserving traditional martial arts while helping students build confidence, discipline, fitness, and practical self-defence skills.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                His journey began with a deep passion for ancient Indian and Chinese martial arts. Over the years, he has trained hundreds of students, many of whom have gone on to win championships at state and national levels. His teaching philosophy blends rigorous physical training with mental conditioning and character development.
              </p>

              <div className="pt-6">
                <h3 className="text-xl font-semibold text-white mb-4">Areas of Expertise</h3>
                <div className="grid grid-cols-2 gap-3">
                  {['Shaolin Kung Fu', 'Wushu', 'Silambam', 'Varma Kalai', 'Taekwondo', 'Self-Defence', 'Tai Chi'].map(skill => (
                    <div key={skill} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full" />
                      <span className="text-gray-300 text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

function Icon({ name }) {
  const icons = {
    fitness: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5h1.5m13.5 0h1.5m-13.5 0v-3m10.5 3v-3m-10.5 0h10.5m-10.5 0H6.75a.75.75 0 01-.75-.75V9a.75.75 0 01.75-.75h.75m9 4.5h.75a.75.75 0 00.75-.75V9a.75.75 0 00-.75-.75H16.5m-10.5 0V6.375c0-.621.504-1.125 1.125-1.125h.375m9 3.75V6.375c0-.621-.504-1.125-1.125-1.125h-.375m-7.5 0h7.5" />
      </svg>
    ),
    brain: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
    shield: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    target: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    bolt: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    community: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    location: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    phone: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    clock: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    trophy: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.996.178-1.768.65-2.08 1.31C2.68 6.558 2.014 8.956 1.5 10.5h1.875c.497 0 .935-.34 1.054-.822.155-.627.37-1.448.605-2.303M18.75 4.236c.996.178 1.768.65 2.08 1.31.49 1.012 1.157 3.41 1.67 4.954h-1.875a1.082 1.082 0 01-1.054-.822 41.13 41.13 0 01-.605-2.303" />
      </svg>
    ),
  }
  return icons[name] || null
}

function WhoCanJoin() {
  const benefits = [
    { icon: 'fitness', title: 'Physical Fitness', desc: 'Build strength, flexibility, and endurance through structured martial arts training.' },
    { icon: 'brain', title: 'Mental Focus', desc: 'Sharpen concentration, develop patience, and cultivate a warrior mindset.' },
    { icon: 'shield', title: 'Self-Defence', desc: 'Learn practical techniques to protect yourself in real-world situations.' },
    { icon: 'target', title: 'Discipline', desc: 'Build character, respect, and the habits that drive success in all areas of life.' },
    { icon: 'bolt', title: 'Confidence', desc: 'Overcome fears and build unshakeable self-belief through progressive challenges.' },
    { icon: 'community', title: 'Community', desc: 'Join a family of like-minded martial artists who push each other to greatness.' },
  ]

  return (
    <section className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <p className="text-red-400 text-sm uppercase tracking-[0.2em] mb-3 text-center font-medium">Who Can Join?</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">Open to All Ages</h2>
          <p className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto">
            From <span className="text-red-400 font-semibold">6 to 60 years</span> — develop confidence, physical fitness, mental focus, discipline, and practical self-defence skills in a safe, structured environment.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 hover:border-red-500/30 transition-all duration-300 hover:-translate-y-1 h-full">
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 mb-4">
                  <Icon name={item.icon} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function Programs() {
  const programs = [
    {
      name: 'Shaolin Kung Fu',
      desc: 'Master ancient Chinese martial arts techniques with powerful strikes, blocks, and dynamic forms. Develop iron body conditioning and explosive speed.',
      img: swordImg,
    },
    {
      name: 'Silambam',
      desc: 'Learn the ancient Tamil martial art of staff fighting. Build coordination, agility, and precision through traditional weapons training.',
      img: groupTraining,
    },
    {
      name: 'Wushu',
      desc: 'Modern competitive Chinese martial arts combining athletic performance with breathtaking acrobatics and combat techniques.',
      img: swordLow,
    },
    {
      name: 'Self-Defence',
      desc: 'Practical combat techniques designed for real-world protection. Learn to neutralize threats quickly and effectively regardless of your size.',
      img: heroImg,
    },
  ]

  return (
    <section id="programs" className="py-24 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <p className="text-red-400 text-sm uppercase tracking-[0.2em] mb-3 text-center font-medium">Training Programs</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">Specialized Teaching</h2>
          <p className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto">
            Personally trained by Master P. Sugumar — dedicated to nurturing strong minds, healthy bodies, disciplined character, and confident individuals.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, i) => (
            <AnimatedSection key={program.name} delay={i * 0.15}>
              <div className="group relative overflow-hidden rounded-2xl h-80 cursor-pointer">
                <img src={program.img} alt={program.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{program.name}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">{program.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const images = [
    { src: championshipImg, title: 'South Indian Silambam Championship' },
    { src: schoolGroup, title: 'School Training Camp' },
    { src: teamImg, title: 'Tiruppur Kumaran Academy Team' },
    { src: certificatesImg, title: 'Certificate Distribution' },
    { src: awardImg, title: 'Award Ceremony' },
    { src: kidsImg, title: 'Kids Belt Ceremony' },
  ]

  return (
    <section id="gallery" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <p className="text-red-400 text-sm uppercase tracking-[0.2em] mb-3 text-center font-medium">Gallery</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">Our Achievements</h2>
          <p className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto">
            Moments of triumph, dedication, and growth from our academy's journey over the past two decades.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <AnimatedSection key={img.title} delay={i * 0.1}>
              <div className="group relative overflow-hidden rounded-xl aspect-video cursor-pointer">
                <img src={img.src} alt={img.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                  <p className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-4 text-center">{img.title}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  const reviews = [
    {
      name: 'Karthik R.',
      role: 'Student (Age 14)',
      text: 'I joined LSKA when I was 8 years old. Master Sugumar taught me not just martial arts but also discipline and respect. I\'ve won 3 state-level championships thanks to his guidance!',
      stars: 5,
    },
    {
      name: 'Priya M.',
      role: 'Parent',
      text: 'My son was very shy and lacked confidence. After 6 months of training here, the transformation was incredible. He now stands tall, speaks confidently, and is physically much stronger.',
      stars: 5,
    },
    {
      name: 'Senthil Kumar',
      role: 'Student (Age 28)',
      text: 'As an adult beginner, I was nervous about starting martial arts. Master made me feel welcome from day one. The self-defence skills I\'ve learned give me real confidence walking home at night.',
      stars: 5,
    },
    {
      name: 'Lakshmi V.',
      role: 'Parent',
      text: 'Both my daughters train here. The environment is safe, the training is structured, and Master Sugumar treats every student like family. Highly recommended for girls looking to learn self-defence.',
      stars: 5,
    },
    {
      name: 'Arun Prakash',
      role: 'Former Student',
      text: 'Training at LSKA for 5 years changed my life. The discipline I learned here carried over into my studies and career. Master\'s approach to building character alongside physical strength is rare.',
      stars: 5,
    },
    {
      name: 'Meena S.',
      role: 'Student (Age 45)',
      text: 'I started at 42 thinking I was too old. Master assured me age is just a number. Three years in, I\'m fitter than I was at 25 and I\'ve earned my blue belt. It\'s never too late!',
      stars: 5,
    },
  ]

  return (
    <section id="reviews" className="py-24 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <p className="text-red-400 text-sm uppercase tracking-[0.2em] mb-3 text-center font-medium">Testimonials</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">What Our Students Say</h2>
          <p className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto">
            Real stories from real students and parents who have experienced the transformative power of martial arts training at LSKA.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <AnimatedSection key={review.name} delay={i * 0.1}>
              <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 hover:border-red-500/30 transition-all duration-300 h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.stars }).map((_, j) => (
                    <span key={j} className="text-yellow-400 text-sm">&#9733;</span>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed flex-1 italic">"{review.text}"</p>
                <div className="mt-4 pt-4 border-t border-gray-700/50">
                  <p className="text-white font-semibold text-sm">{review.name}</p>
                  <p className="text-gray-500 text-xs">{review.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <p className="text-red-400 text-sm uppercase tracking-[0.2em] mb-3 text-center font-medium">Get In Touch</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">Start Your Journey</h2>
          <p className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto">
            Ready to transform your life through martial arts? Reach out to us today and take the first step towards becoming the best version of yourself.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <span className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400">
                    <Icon name="location" />
                  </span>
                  Location
                </h3>
                <p className="text-gray-400 pl-10">Tiruppur, Tamil Nadu, India</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <span className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400">
                    <Icon name="phone" />
                  </span>
                  Phone
                </h3>
                <p className="text-gray-400 pl-10">Contact Master P. Sugumar directly</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <span className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400">
                    <Icon name="clock" />
                  </span>
                  Training Hours
                </h3>
                <p className="text-gray-400 pl-10">Morning: 6:00 AM - 8:00 AM</p>
                <p className="text-gray-400 pl-10">Evening: 5:00 PM - 7:00 PM</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <span className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400">
                    <Icon name="trophy" />
                  </span>
                  Age Group
                </h3>
                <p className="text-gray-400 pl-10">Open to all ages: 6 to 60 years</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
              />
              <select className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-gray-500 focus:outline-none focus:border-red-500 transition-colors">
                <option value="">Select Program</option>
                <option>Shaolin Kung Fu</option>
                <option>Silambam</option>
                <option>Wushu</option>
                <option>Self-Defence</option>
                <option>Tai Chi</option>
              </select>
              <textarea
                placeholder="Your Message"
                rows="4"
                className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-semibold uppercase tracking-wider transition-all hover:scale-[1.02] shadow-lg shadow-red-600/20"
              >
                Send Enquiry
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-black text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <p className="text-xl font-bold"><span className="text-red-500">LSKA</span> Academy</p>
            <p className="text-gray-500 text-sm mt-1">Legendary Shaolin Kung-Fu Academy | Tiruppur | Since 2003 | Regd. 156/2015 — All India Federation</p>
          </div>
          <div className="flex gap-6">
            {['Home', 'About', 'Programs', 'Gallery', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-red-400 text-sm transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-600 text-sm">&copy; 2003 - 2026 Legendary Shaolin Kung-Fu Academy. All rights reserved.</p>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-800/50">
          <p className="text-gray-500 text-xs text-center mb-3">Designed & Developed by</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <p className="text-white font-semibold text-sm">S. SAKTHI</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="tel:+919361802547" className="flex items-center gap-1.5 text-gray-400 hover:text-red-400 text-xs transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                +91 93618 02547
              </a>
              <a href="mailto:ssakthitselvan7@gmail.com" className="flex items-center gap-1.5 text-gray-400 hover:text-red-400 text-xs transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                ssakthitselvan7@gmail.com
              </a>
              <a href="https://linkedin.com/in/ssakthitselvan" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-gray-400 hover:text-red-400 text-xs transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a href="https://github.com/SSAKTHITSELVAN" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-gray-400 hover:text-red-400 text-xs transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <WhoCanJoin />
      <Programs />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
