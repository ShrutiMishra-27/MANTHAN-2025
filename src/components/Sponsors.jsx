import { sponsors } from "../data/sponsors";

export default function Sponsors() {
  return (
    <section className="container-max py-20">
      <div class = "scroll-smooth" className="flex items-end justify-between gap-4">
        <h2 id = "sponsors" className="text-3xl sm:text-4xl font-bold">Sponsors & Partners</h2>
        <a
          href="#contact"
          className="hidden sm:inline text-sm text-slate-300 hover:text-white"
        >
          Become a Sponsor
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8">
        {sponsors.map((sp) => (
          <a
            key={sp.name}
            href={sp.href}
            className="glass rounded-2xl p-4 flex items-center justify-center hover:scale-105 transition-all ease-in-out"
          >
            <img src={sp.logo} alt={sp.name} className="h-10 " />
          </a>
        ))}
      </div>
    </section>
  );
}
