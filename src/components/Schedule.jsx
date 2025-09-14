import { schedule } from '../data/schedule'

export default function Schedule(){
  return (
    <section className="container-max py-20">
      <h2 className="text-3xl sm:text-4xl font-bold">Schedule</h2>
      <div className="mt-8 grid lg:grid-cols-3 gap-6">
        {schedule.map(day => (
          <div key={day.day} className="glass rounded-2xl p-6 hover:scale-105 hover:bg-slate-50/10 hover:shadow-lg hover:shadow-primary-600 transition-all ease-in-out duration-300">
            <h3 className="text-xl font-bold text-primary-300 hover:scale-105 transition-all duration-300">{day.day}</h3>
            <ul className="mt-4 space-y-3">
              {day.items.map((it, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="text-sm text-slate-400 w-16 hover:scale-105 transition-all duration-300">{it.time}</span>
                  <span className="hover:scale-105 transition-all duration-300">{it.title}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
