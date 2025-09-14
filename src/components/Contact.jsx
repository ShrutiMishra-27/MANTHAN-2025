import { CONTACT } from '../data/config'

export default function Contact(){
  return (
    <section className="container-max py-20">
      <h2 className="text-3xl sm:text-4xl font-bold">Contact</h2>
      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <div className="glass rounded-2xl p-6 hover:shadow-square hover:shadow-primary-600 transition-all ease-in-out duration-300">
          <div className="text-slate-300 text-lg font-semibold"><i class="fa-solid fa-envelope"></i>&nbsp;Email</div>
          <a className="block mt-1 font-light hover:text-primary-300" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
        <div className="glass rounded-2xl p-6 hover:shadow-square hover:shadow-primary-600 transition-all ease-in-out duration-300">
          <div className="text-slate-300 text-lg font-semibold"><i class="fa-solid fa-phone-volume"></i>&nbsp;Phone</div>
          <a className="block mt-1 font-light hover:text-primary-300" href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>
        </div>
        <div className="glass rounded-2xl p-6 hover:shadow-square hover:shadow-primary-600 transition-all ease-in-out duration-300">
          <div className="text-slate-300 text-lg font-semibold"><i class="fa-solid fa-location-dot spin"></i>&nbsp;Address</div>
          <div className="mt-1 font-light"><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a></div>
        </div>
      </div>
    </section>
  )
}
