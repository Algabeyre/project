import { Link } from 'react-router-dom'
import { Zap, Users, TrendingUp, CheckCircle, Calendar } from 'lucide-react'
import TestimonialCard from '../components/TestimonialCard'

export default function Home() {
  const testimonials = [
    { name: 'Alex Johnson', role: 'Passed First Time', text: 'Amazing instructors and very professional. I passed my test on my first attempt!', rating: 5 },
    { name: 'Sarah Lee', role: 'Intensive Course', text: 'Completed the intensive course in just 2 weeks. Highly recommended!', rating: 5 },
    { name: 'Mike Brown', role: 'Nervous Driver', text: 'Came in anxious but left confident. Best decision ever!', rating: 5 },
  ]

  const stats = [
    { icon: Users, label: 'Students Trained', value: '2,500+' },
    { icon: TrendingUp, label: 'Pass Rate', value: '96%' },
    { icon: Zap, label: 'Years Experience', value: '25+' },
  ]

  return (
    <div>
      <section className="relative min-h-screen bg-gradient-to-br from-blue-50 dark:from-slate-900 to-cyan-50 dark:to-slate-800 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center w-full">
          <div className="animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Learn to Drive with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Confidence</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Professional driving lessons with experienced instructors. Pass your test with our proven 96% success rate.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link to="/booking" className="btn-primary flex items-center gap-2">
                <Calendar size={20} /> Book Your Lesson
              </Link>
              <Link to="/courses" className="btn-secondary">
                View Courses
              </Link>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 text-white text-center">
              <Zap size={80} className="mx-auto mb-4" />
              <h2 className="text-3xl font-bold">Get Started Today</h2>
              <p className="mt-4 text-lg opacity-90">Join hundreds of students who passed their tests</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="card p-8 text-center animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <stat.icon className="text-blue-600 size-12 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-2">{stat.label}</p>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">Why Choose DriveKey?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Experienced Instructors', desc: 'Our instructors have 5-12 years of professional experience.' },
              { title: 'Modern Fleet', desc: 'Drive the latest vehicles equipped with modern safety features.' },
              { title: 'Flexible Scheduling', desc: 'Book lessons at times that suit your schedule best.' },
            ].map((feature, idx) => (
              <div key={idx} className="card p-8">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="text-green-600" size={24} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{feature.title}</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">What Our Students Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard key={idx} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 opacity-90">Book your first lesson today and take the first step to becoming a confident driver.</p>
          <Link to="/booking" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block">
            Book Now
          </Link>
        </div>
      </section>
    </div>
  )
}
