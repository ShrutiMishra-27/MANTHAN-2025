import { Link } from 'react-router-dom';

export default function EventCard({ e }) {
  return (
    <div className="glass rounded-2xl p-6 flex flex-col hover:scale-105 hover:bg-slate-50/10 hover:shadow-lg hover:shadow-primary-600 transition-all ease-in-out duration-300">
      <h3 className="text-xl font-bold text-shadow hover:scale-105 transition-all duration-300">{e.title}</h3>
      <p className="text-slate-300 mt-2 hover:scale-105 transition-all duration-300">{e.short}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {e.tags.map(t => (
          <span key={t} className="text-xs bg-white/10 px-2 py-1 rounded-full hover:scale-105 transition-all duration-300">{t}</span>
        ))}
      </div>
      <div className="mt-4 text-primary-300 text-sm hover:scale-105 transition-all duration-300">{e.prize}</div>
      <div className="mt-auto pt-6 gap-4 flex">
        <a target="_blank" rel="noreferrer" href={e.register} className="inline-block bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-xl hover:scale-105 transition-all duration-300">
          Register
        </a>
        <Link to={`/guidelines/${e.id}`} className="inline-block glass border-2 hover:border-purple-700 px-4 py-2 rounded-xl transition-all duration-300">
          Guideline
        </Link>
      </div>
    </div>
  )
}

