import { Star, TrendingUp, Users } from 'lucide-react'

export default function InstructorCard({ instructor }) {
  return (
    <div className="card p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full mx-auto mb-4 flex items-center justify-center">
        <span className="text-white text-2xl font-bold">{instructor.name.charAt(0)}</span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{instructor.name}</h3>
      <p className="text-blue-600 font-semibold mb-4">{instructor.specialization}</p>

      <div className="space-y-2 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center gap-2 text-yellow-500">
          <Star size={18} fill="currentColor" />
          <span className="font-bold text-gray-900 dark:text-white">{instructor.rating}</span>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm">{instructor.experience} experience</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Pass Rate</p>
          <p className="text-2xl font-bold text-green-600">{instructor.passRate}</p>
        </div>
        <div>
          <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
            <Users size={18} />
            <span className="text-sm font-semibold">{instructor.students}</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Students</p>
        </div>
      </div>
    </div>
  )
}
