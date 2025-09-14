import { events } from '../data/events'
import EventCard from './EventCard'

export default function Events(){
  return (
    <section className="container-max py-20">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl font-bold">Events</h2>
        <a href="#contact" className="hidden sm:inline text-sm text-slate-300 hover:text-white">Have questions?</a>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {events.map(e => <EventCard key={e.id} e={e} />)}
      </div>
    </section>
  )
}
