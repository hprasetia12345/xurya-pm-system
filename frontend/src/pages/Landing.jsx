import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Sun, 
  Wind, 
  Zap, 
  Globe, 
  Users, 
  TrendingUp, 
  Award,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  Battery,
  Leaf,
  Building
} from 'lucide-react'

const Landing = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      
      // Update active section based on scroll
      const sections = ['hero', 'about', 'features', 'stats', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const stats = [
    { value: '500MW+', label: 'Total Capacity', icon: Zap },
    { value: '150+', label: 'Projects Completed', icon: Award },
    { value: '50+', label: 'Expert Engineers', icon: Users },
    { value: '99.9%', label: 'Uptime', icon: TrendingUp }
  ]

  const features = [
    {
      icon: Sun,
      title: 'Solar Energy Solutions',
      description: 'Cutting-edge PLTS technology with maximum efficiency and minimal environmental impact',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Battery,
      title: 'Energy Storage',
      description: 'Advanced battery systems for reliable power supply and grid independence',
      color: 'from-blue-400 to-purple-500'
    },
    {
      icon: Leaf,
      title: 'Sustainable Future',
      description: 'Zero-emission energy solutions contributing to a cleaner environment',
      color: 'from-green-400 to-teal-500'
    },
    {
      icon: Building,
      title: 'Smart Infrastructure',
      description: 'Integrated energy management systems for commercial and industrial applications',
      color: 'from-purple-400 to-pink-500'
    }
  ]

  const values = [
    {
      title: 'Innovation',
      description: 'Pioneering renewable energy solutions with cutting-edge technology',
      icon: Zap
    },
    {
      title: 'Sustainability',
      description: 'Committed to environmental protection and clean energy',
      icon: Leaf
    },
    {
      title: 'Excellence',
      description: 'Delivering world-class energy solutions with unmatched quality',
      icon: Award
    },
    {
      title: 'Partnership',
      description: 'Building lasting relationships with clients and stakeholders',
      icon: Users
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-gray-900/95 backdrop-blur-md shadow-xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">Xurya Energy</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['about', 'features', 'stats', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors duration-200 hover:text-yellow-400 ${
                    activeSection === section ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                >
                  {section}
                </button>
              ))}
              <Link
                to="/login"
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Staff Portal
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
              {['about', 'features', 'stats', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left py-2 px-4 rounded-lg hover:bg-gray-800 capitalize"
                >
                  {section}
                </button>
              ))}
              <Link
                to="/login"
                className="block w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full font-semibold text-center"
              >
                Staff Portal
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-blue-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-purple-400/20 rounded-full blur-xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 bg-clip-text text-transparent animate-gradient">
              Revolutionizing Energy
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transforming the future with sustainable solar energy solutions. 
              Powering progress, protecting our planet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/login"
                className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Enter Staff Portal</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={() => scrollToSection('about')}
                className="border-2 border-gray-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 hover:border-gray-500 transition-all duration-300"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-6 h-6 text-gray-400 rotate-90" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Leading the Energy Revolution
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Xurya Energy is at the forefront of renewable energy innovation, 
                delivering cutting-edge solar power solutions that transform how we generate and consume energy. 
                Our commitment to excellence drives us to create sustainable, efficient, and reliable energy systems for a brighter future.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-yellow-400">{value.title}</h3>
                      <p className="text-sm text-gray-400">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-2xl blur-2xl"></div>
              <div className="relative bg-gray-800 rounded-2xl p-8 border border-gray-700">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <Globe className="w-12 h-12 text-yellow-400" />
                    <div>
                      <h3 className="text-2xl font-bold">Global Impact</h3>
                      <p className="text-gray-400">Powering communities worldwide</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Wind className="w-12 h-12 text-blue-400" />
                    <div>
                      <h3 className="text-2xl font-bold">Clean Energy</h3>
                      <p className="text-gray-400">Zero emissions, maximum efficiency</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <TrendingUp className="w-12 h-12 text-green-400" />
                    <div>
                      <h3 className="text-2xl font-bold">Continuous Growth</h3>
                      <p className="text-gray-400">Expanding our renewable footprint</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Comprehensive Energy Solutions
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From solar panels to smart grid systems, we provide end-to-end renewable energy solutions
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300 group-hover:transform group-hover:scale-105">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Quantifying our contribution to a sustainable future
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full blur-xl group-hover:scale-110 transition-transform duration-300"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto">
                    <stat.icon className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                    {stat.value}
                  </h3>
                  <p className="text-gray-400">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-3xl blur-2xl"></div>
            <div className="relative bg-gray-800 rounded-3xl p-12 border border-gray-700">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-6">
                Ready to Join the Energy Revolution?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Access our comprehensive project management system and be part of our mission to create a sustainable future.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <span>Enter Staff Portal</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Sun className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">Xurya Energy</span>
              </div>
              <p className="text-gray-400 text-sm">
                Revolutionizing energy through innovative solar solutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-yellow-400">Solutions</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Solar Panels</li>
                <li>Energy Storage</li>
                <li>Smart Grid</li>
                <li>Consulting</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-yellow-400">Company</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>About Us</li>
                <li>Careers</li>
                <li>Partners</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-yellow-400">Connect</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>LinkedIn</li>
                <li>Twitter</li>
                <li>Instagram</li>
                <li>YouTube</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Xurya Energy. All rights reserved. | Revolutionizing Energy</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
