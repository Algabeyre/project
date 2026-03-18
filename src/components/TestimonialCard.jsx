import { Star } from 'lucide-react'

export default function TestimonialCard({ name, role, text, rating }) {
  return (
    <div className="card p-6">
      <div className="flex gap-1 mb-3">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
        ))}
      </div>
      <p className="text-gray-600 dark:text-gray-300 mb-4">{text}</p>
      <div>
        <p className="font-bold text-gray-900 dark:text-white">{name}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>
      </div>
    </div>
  )
}
