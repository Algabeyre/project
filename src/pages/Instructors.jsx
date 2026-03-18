import { instructors } from '../data/instructors'
import InstructorCard from '../components/InstructorCard'

export default function Instructors() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Instructors</h1>
          <p className="text-xl opacity-90">Meet our team of experienced and certified driving instructors</p>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {instructors.map((instructor, idx) => (
              <div key={instructor.id} className="animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <InstructorCard instructor={instructor} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-slate-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Why Our Instructors Excel</h2>
            <div className="space-y-4">
              {[
                'Fully qualified and certified to teach all vehicle types',
                'Comprehensive police background checks',
                'Enhanced DBS verification',
                'Ongoing professional development and training',
                'Patient and encouraging teaching approach',
                'Specialized in nervous drivers and difficult situations',
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
