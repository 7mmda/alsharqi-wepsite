import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Code2, Sparkles, Server, Globe, Mail, ExternalLink, Github, Linkedin, Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import './App.css'

// Import images
import logo from './assets/IMG_1254(4).jpeg'
import alqLogo from './assets/alq-logo.gif'
import alsharqiBanner from './assets/alsharqi-banner.gif'
import dashboardImg from './assets/image.png'
import ministryLoginImg from './assets/ministry-login-preview.jpeg'
import rulesImg from './assets/IMG_1695.jpeg'
import bankImg from './assets/IMG_1661(3).jpeg'
import bankLoginImg from './assets/IMG_1638.jpeg'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const skills = [
    { name: 'JavaScript', level: 95 },
    { name: 'Python', level: 90 },
    { name: 'React', level: 92 },
    { name: 'Node.js', level: 88 },
    { name: 'TypeScript', level: 85 },
    { name: 'MongoDB', level: 87 },
    { name: 'PostgreSQL', level: 85 },
    { name: 'Docker', level: 82 },
    { name: 'AWS', level: 80 },
    { name: 'Discord.js', level: 95 },
    { name: 'Flask', level: 88 },
    { name: 'Git', level: 90 }
  ]

  const projects = [
    {
      title: 'نظام إدارة وزارة الداخلية',
      description: 'نظام إدارة متكامل لوزارة الداخلية في سيرفر AL7DOD RP، يتضمن لوحة تحكم شاملة مع إحصائيات مفصلة، إدارة المخالفات، الموظفين، والبلاغات.',
      image: dashboardImg,
      tech: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
      featured: true
    },
    {
      title: 'نظام تسجيل الدخول - وزارة الداخلية',
      description: 'واجهة تسجيل دخول آمنة وأنيقة لنظام وزارة الداخلية مع تصميم فاخر ومتناسق.',
      image: ministryLoginImg,
      tech: ['React', 'Tailwind CSS', 'JWT'],
      featured: false
    },
    {
      title: 'بنك الحدود الوطني',
      description: 'نظام بنكي متكامل يتضمن إدارة الحسابات، الأرصدة، التحويلات، وإدارة المستخدمين مع واجهة مستخدم احترافية.',
      image: bankImg,
      tech: ['React', 'Node.js', 'PostgreSQL', 'Express'],
      featured: true
    },
    {
      title: 'نظام تسجيل الدخول - بنك الحدود',
      description: 'واجهة تسجيل دخول آمنة لبنك الحدود الوطني مع تصميم يعكس الهوية البصرية للبنك.',
      image: bankLoginImg,
      tech: ['React', 'Tailwind CSS', 'Authentication'],
      featured: false
    },
    {
      title: 'موقع قوانين سيرفر AL7DOD RP',
      description: 'موقع تفاعلي يعرض جميع قوانين سيرفر AL7DOD RP بشكل منظم وسهل القراءة.',
      image: rulesImg,
      tech: ['React', 'Tailwind CSS', 'Framer Motion'],
      featured: false
    }
  ]

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-card/95 backdrop-blur-lg border-b border-border shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={alqLogo} alt="ALQ Logo" className="h-12 w-12 rounded-full border-2 border-primary" />
              <div>
                <h1 className="text-xl font-bold text-primary">ALSHARQI</h1>
                <p className="text-xs text-muted-foreground">Developer & Innovator</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              {['home', 'about', 'skills', 'projects', 'server', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    activeSection === section ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {section === 'home' && 'الرئيسية'}
                  {section === 'about' && 'عني'}
                  {section === 'skills' && 'المهارات'}
                  {section === 'projects' && 'المشاريع'}
                  {section === 'server' && 'السيرفر'}
                  {section === 'contact' && 'تواصل معي'}
                </button>
              ))}
            </div>
            <button
              className="md:hidden text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-20 left-0 right-0 z-40 md:hidden bg-card/95 backdrop-blur-lg border-b border-border shadow-xl"
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex flex-col gap-4">
              {['home', 'about', 'skills', 'projects', 'server', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => {
                    scrollToSection(section)
                    setMobileMenuOpen(false)
                  }}
                  className={`text-right text-lg font-medium transition-colors hover:text-primary py-2 ${
                    activeSection === section ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {section === 'home' && 'الرئيسية'}
                  {section === 'about' && 'عني'}
                  {section === 'skills' && 'المهارات'}
                  {section === 'projects' && 'المشاريع'}
                  {section === 'server' && 'السيرفر'}
                  {section === 'contact' && 'تواصل معي'}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.img
              src={alsharqiBanner}
              alt="ALSHARQI Banner"
              className="mx-auto mb-8 h-32 rounded-2xl shadow-2xl border-2 border-primary/50"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            />
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <Badge className="text-lg px-6 py-2 bg-primary/20 text-primary border-primary/50">
                <Sparkles className="w-4 h-4 mr-2" />
                يوسف الشرقي | Yousef ALSHARQI
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent"
            >
              ALQ
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-2xl mx-auto"
            >
              مبرمج محترف | مبتكر تقني | Ship في سيرفر AL7DOD RP
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-lg text-muted-foreground mb-8 flex items-center justify-center gap-2"
            >
              <Globe className="w-5 h-5 text-primary" />
              من الإمارات العربية المتحدة 🇦🇪
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex gap-4 justify-center flex-wrap"
            >
              <Button
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50"
              >
                <Code2 className="w-5 h-5 mr-2" />
                استكشف مشاريعي
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('contact')}
                className="border-primary/50 hover:bg-primary/10"
              >
                <Mail className="w-5 h-5 mr-2" />
                تواصل معي
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              عني
            </h2>
            
            <Card className="bg-card/50 backdrop-blur border-border/50 shadow-xl">
              <CardContent className="p-8">
                <div className="prose prose-invert max-w-none">
                  <p className="text-lg leading-relaxed text-foreground mb-6">
                    مرحباً! أنا <span className="text-primary font-semibold">يوسف الشرقي (ALSHARQI)</span>، مبرمج محترف ومبتكر تقني من <span className="text-primary font-semibold">الإمارات العربية المتحدة 🇦🇪</span>. أتمتع بشغف عميق لتطوير حلول تقنية مبتكرة وإبداعية تلبي احتياجات المجتمعات الرقمية.
                  </p>
                  
                  <p className="text-lg leading-relaxed text-foreground mb-6">
                    بدأت رحلتي في عالم البرمجة منذ سنوات، حيث قمت بتطوير مهاراتي في مجموعة واسعة من لغات البرمجة والتقنيات الحديثة. أتخصص في تطوير تطبيقات الويب الكاملة (Full-Stack Development)، بوتات الدسكورد المتقدمة، وأنظمة الإدارة المعقدة.
                  </p>

                  <p className="text-lg leading-relaxed text-foreground mb-6">
                    أشغل منصب <span className="text-primary font-semibold">Ship</span> في سيرفر <span className="text-primary font-semibold">AL7DOD CITY RP - 🇸🇦</span>، وهو سيرفر Roleplay على منصة روبلوكس يضم مجتمعاً نشطاً ومتفاعلاً. قمت بتطوير العديد من الأنظمة المخصصة للسيرفر التي تعزز تجربة اللعب وتوفر بيئة تفاعلية غنية.
                  </p>

                  <p className="text-lg leading-relaxed text-foreground">
                    أسعى دائماً لتعلم تقنيات جديدة وتحسين مهاراتي، وأؤمن بأن التكنولوجيا هي المفتاح لبناء مستقبل أفضل. أهدف إلى خلق حلول تقنية تترك أثراً إيجابياً وتساهم في تطوير المجتمعات الرقمية.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-muted/20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              المهارات والخبرات البرمجية
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-foreground">{skill.name}</h3>
                        <span className="text-sm font-bold text-primary">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.05 }}
                          viewport={{ once: true }}
                          className="bg-gradient-to-r from-primary to-accent h-2.5 rounded-full"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              مشاريعي
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={project.featured ? 'lg:col-span-2' : ''}
                >
                  <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 overflow-hidden group">
                    <div className={`relative overflow-hidden ${project.featured ? 'h-96' : 'h-64'}`}>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
                      {project.featured && (
                        <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                          <Sparkles className="w-3 h-3 mr-1" />
                          مشروع مميز
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-2xl font-bold mb-3 text-foreground">{project.title}</h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="outline" className="border-primary/30 text-primary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Server Section */}
      <section id="server" className="py-24 bg-muted/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              سيرفر AL7DOD RP - 🇸🇦
            </h2>

            <Card className="max-w-4xl mx-auto bg-card/50 backdrop-blur border-border/50 shadow-2xl overflow-hidden">
              <div className="relative h-64">
                <img
                  src={logo}
                  alt="AL7DOD RP Logo"
                  className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src={logo}
                    alt="AL7DOD RP Logo"
                    className="h-40 w-40 rounded-full border-4 border-primary shadow-2xl shadow-primary/50"
                  />
                </div>
              </div>
              
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold mb-3 text-foreground">AL7DOD CITY RP - 🇸🇦</h3>
                  <p className="text-muted-foreground text-lg">سيرفر Roleplay احترافي على روبلوكس</p>
                </div>

                <div className="prose prose-invert max-w-none mb-8">
                  <p className="text-lg leading-relaxed text-foreground mb-4">
                    <span className="text-primary font-semibold">AL7DOD CITY RP</span> هو سيرفر Roleplay متطور على منصة روبلوكس، يوفر تجربة لعب أدوار غنية ومتكاملة. يضم السيرفر مجتمعاً نشطاً من اللاعبين الذين يستمتعون بتجسيد أدوار مختلفة في مدينة افتراضية مليئة بالفرص والتحديات.
                  </p>

                  <p className="text-lg leading-relaxed text-foreground mb-4">
                    قمت بتطوير العديد من الأنظمة المخصصة للسيرفر، بما في ذلك نظام إدارة وزارة الداخلية، نظام بنك الحدود الوطني، وأنظمة إدارة الشخصيات والفصائل. هذه الأنظمة تعزز تجربة اللعب وتوفر بيئة تفاعلية واقعية.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50"
                    onClick={() => window.open('https://discord.gg/77c', '_blank')}
                  >
                    <Server className="w-5 h-5 mr-2" />
                    انضم إلى السيرفر
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary/50 hover:bg-primary/10"
                    onClick={() => scrollToSection('projects')}
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    شاهد المشاريع
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              تواصل معي
            </h2>

            <Card className="max-w-2xl mx-auto bg-card/50 backdrop-blur border-border/50 shadow-2xl">
              <CardContent className="p-8">
                <p className="text-center text-lg text-muted-foreground mb-8">
                  هل لديك مشروع أو فكرة تود مناقشتها؟ لا تتردد في التواصل معي!
                </p>

                <div className="space-y-6">
                  <div className="flex items-center justify-center gap-4 p-4 bg-muted/30 rounded-lg border border-border/50">
                    <Mail className="w-6 h-6 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">البريد الإلكتروني</p>
                      <a href="mailto:alsharqidev@outlook.com" className="text-lg font-semibold text-primary hover:underline">alsharqidev@outlook.com</a>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-4 p-4 bg-muted/30 rounded-lg border border-border/50">
                    <Server className="w-6 h-6 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">سيرفر الدسكورد</p>
                      <a
                        href="https://discord.gg/77c"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-semibold text-primary hover:underline"
                      >
                        discord.gg/77c
                      </a>
                    </div>
                  </div>

                  <div className="flex justify-center gap-4 pt-4">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-primary/50 hover:bg-primary/10"
                    >
                      <Github className="w-5 h-5 mr-2" />
                      GitHub
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-primary/50 hover:bg-primary/10"
                    >
                      <Linkedin className="w-5 h-5 mr-2" />
                      LinkedIn
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50 bg-card/30 backdrop-blur">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={alqLogo} alt="ALQ Logo" className="h-10 w-10 rounded-full border-2 border-primary" />
              <div>
                <p className="font-semibold text-foreground">Yousef ALSHARQI</p>
                <p className="text-sm text-muted-foreground">ALQ - Developer & Innovator</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 ALSHARQI. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

