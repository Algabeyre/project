import { courses } from '../data/courses'
import CourseCard from '../components/CourseCard'

export default function Courses() {
  const courseTypes = {
    beginner: 'Beginner',
    intensive: 'Intensive',
    specialist: 'Specialist',
    refresher: 'Refresher',
    advanced: 'Advanced',
  }

  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Courses</h1>
          <p className="text-xl opacity-90">Choose the perfect course for your driving journey</p>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, idx) => (
              <div key={course.id} className="animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-slate-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">Course Types Explained</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(courseTypes).map(([key, value]) => (
              <div key={key} className="card p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{value} Lessons</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {key === 'beginner' && 'Perfect for learner drivers starting their journey. Build confidence and master the fundamentals of car control.'}
                  {key === 'intensive' && 'Accelerated program for quick learning. Complete your training in 2-3 weeks with extended daily lessons.'}
                  {key === 'specialist' && 'Targeted training for specific skills like motorway driving, manual transmission, or challenging road types.'}
                  {key === 'refresher' && 'Update your driving skills after a break. Perfect for returning drivers or those needing a confidence boost.'}
                  {key === 'advanced' && 'Advanced techniques after passing your test. Pass Plus certified to reduce insurance costs.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
