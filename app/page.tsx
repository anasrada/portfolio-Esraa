"use client"

import { useState, useEffect } from "react"
import { ArrowDown, Mail, Linkedin, Sparkles, Target, Users, TrendingUp, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "experience", "contact"]
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) {
        setActiveSection(current)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  const navItems = [
    { id: "home", label: "الرئيسية" },
    { id: "about", label: "نبذة عني" },
    { id: "skills", label: "المهارات" },
    { id: "experience", label: "الخبرات" },
    { id: "contact", label: "التواصل" },
  ]

  const skills = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "إدارة الأعمال",
      description: "إدارة شاملة للعمليات التجارية وتحقيق الأهداف الاستراتيجية",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "التخطيط الاستراتيجي",
      description: "وضع خطط استراتيجية فعّالة لتطوير الأعمال والنمو المستدام",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "إدارة الفرق",
      description: "قيادة وتوجيه الفرق لتحقيق أفضل النتائج والأداء المتميز",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "تحليل الأداء",
      description: "تحليل المؤشرات وتقييم الأداء لاتخاذ قرارات مدروسة",
    },
  ]

  const experiences = [
    {
      year: "2022 - الحالي",
      title: "مديرة أعمال تنفيذية",
      company: "شركة الابتكار للاستشارات",
      description: "قيادة الفريق التنفيذي وإدارة العمليات الاستراتيجية والتخطيط المالي",
    },
    {
      year: "2020 - 2022",
      title: "مديرة تطوير الأعمال",
      company: "مؤسسة النجاح للخدمات المهنية",
      description: "تطوير استراتيجيات النمو وإدارة العلاقات مع العملاء الرئيسيين",
    },
    {
      year: "2018 - 2020",
      title: "مستشارة إدارة أعمال",
      company: "مكتب الرؤية للاستشارات",
      description: "تقديم الاستشارات الإدارية وتطوير حلول الأعمال للشركات",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-3xl font-script bg-gradient-to-l from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              الإدارية إسراء
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-10">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors hover:text-rose-500 ${
                    activeSection === item.id ? "text-rose-500" : "text-gray-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-rose-100">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-right px-4 py-2 rounded-lg transition-colors ${
                    activeSection === item.id ? "bg-rose-50 text-rose-500" : "text-gray-600 hover:bg-rose-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <div className="inline-block px-6 py-2 bg-rose-100/50 rounded-full text-rose-600 text-sm font-medium">
              مرحباً بك في عالمي المهني
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              <span className="block">إدارة ذكية.. لنتائج استثنائية</span>
              <span className="block bg-gradient-to-l from-rose-500 to-purple-500 bg-clip-text text-transparent">
                مع مديرة الأعمال إسراء
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              أقود رحلة النجاح من خلال التخطيط الاستراتيجي والإدارة الاحترافية
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              className="bg-gradient-to-l from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              تواصلي معي
            </Button>
          </div>

          <div className="pt-12">
            <button
              onClick={() => scrollToSection("about")}
              className="animate-bounce text-rose-500 hover:text-rose-600 transition-colors"
            >
              <ArrowDown className="w-8 h-8 mx-auto" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">نبذة عني</h2>
            <div className="w-20 h-1 bg-gradient-to-l from-rose-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <Card className="p-8 sm:p-12 bg-white/60 backdrop-blur-sm border-rose-100 shadow-xl">
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                مديرة أعمال متمرسة مع سجل حافل في قيادة المبادرات الاستراتيجية وإدارة العمليات التجارية المعقدة. أتميز
                بالقدرة على تحويل الرؤى إلى واقع ملموس من خلال التخطيط المحكم والتنفيذ الفعّال.
              </p>
              <p>
                أؤمن بأن النجاح يأتي من خلال الجمع بين التفكير الاستراتيجي والقيادة الملهمة. خبرتي في إدارة الفرق متعددة
                التخصصات وتطوير العمليات ساعدت العديد من المؤسسات على تحقيق أهدافها وتجاوز التوقعات.
              </p>
              <p>
                أسعى دائماً لتطوير بيئات عمل محفزة تشجع على الابتكار والإبداع، مع الحفاظ على أعلى معايير الاحترافية
                والأداء.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-white/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">المهارات</h2>
            <div className="w-20 h-1 bg-gradient-to-l from-rose-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <Card
                key={index}
                className="p-8 bg-white border-rose-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-gradient-to-br from-rose-100 to-purple-100 rounded-2xl text-rose-600">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{skill.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{skill.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">الخبرات العملية</h2>
            <div className="w-20 h-1 bg-gradient-to-l from-rose-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className="p-8 bg-white/60 backdrop-blur-sm border-rose-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/4">
                    <div className="inline-block px-4 py-2 bg-gradient-to-br from-rose-100 to-purple-100 rounded-full text-rose-600 font-medium text-sm">
                      {exp.year}
                    </div>
                  </div>
                  <div className="md:w-3/4 space-y-2">
                    <h3 className="text-2xl font-bold text-gray-900">{exp.title}</h3>
                    <p className="text-lg text-rose-500 font-medium">{exp.company}</p>
                    <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-rose-100/50 to-purple-100/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">التواصل</h2>
            <div className="w-20 h-1 bg-gradient-to-l from-rose-500 to-purple-500 mx-auto rounded-full"></div>
            <p className="text-xl text-gray-600">دعنا نبدأ حواراً حول كيف يمكنني مساعدتك</p>
          </div>

          <Card className="p-8 sm:p-12 bg-white border-rose-100 shadow-xl">
            <div className="space-y-8">
              <div className="flex items-center gap-4 p-6 bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl hover:shadow-lg transition-all">
                <div className="p-3 bg-white rounded-xl text-rose-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">البريد الإلكتروني</p>
                  <a
                    href="mailto:esraa.madibra@example.com"
                    className="text-lg font-medium text-gray-900 hover:text-rose-500 transition-colors"
                  >
                    esraa.madibra@example.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-6 bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl hover:shadow-lg transition-all">
                <div className="p-3 bg-white rounded-xl text-rose-500">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">لينكد إن</p>
                  <a
                    href="https://linkedin.com/in/esraa-madibra"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-medium text-gray-900 hover:text-rose-500 transition-colors"
                  >
                    linkedin.com/in/esraa-madibra
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-white border-t border-rose-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-600">© 2025 الإدارية إسراء. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  )
}
