import { Link } from 'react-router-dom'
import { Clock, BookOpen, ArrowRight } from 'lucide-react'

export default function CourseCard({ course }) {
  return (
    <div className="card p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="mb-4">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{course.name}</h3>
        <p className="text-gray-600 dark:text-gray-400">{course.description}</p>
      </div>

      <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <Clock size={18} className="text-blue-600" />
          <span>{course.duration} per lesson</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <BookOpen size={18} className="text-blue-600" />
          <span>{course.lessons} lessons</span>
        </div>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Total Price</p>
          <p className="text-3xl font-bold text-blue-600">${course.price}</p>
        </div>
        <Link
          to="/booking"
          className="btn-primary flex items-center gap-2 text-sm"
        >
          Book Now <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  )
}
