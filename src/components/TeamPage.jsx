import { faculty, students, developers } from "../data/team";

const Card = ({ p }) => (
  <div className="glass rounded-2xl p-5 text-center hover:bg-slate-50/10 transition-all duration-300">
    {p.img ? (
      <img 
        src={p.img} 
        alt={p.name} 
        className="mx-auto h-24 w-24 rounded-full object-cover object-center border-4 border-white/20 hover:scale-105 transition-all duration-300" 
      />
    ) : (
      // Fallback for people without images
      <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 border-4 border-white/20 flex items-center justify-center hover:scale-105 transition-all duration-300">
        <span className="text-2xl text-white font-bold">
          {p.name.split(' ').map(n => n[0]).join('')}
        </span>
      </div>
    )}
    <div className="mt-3 font-semibold text-lg">{p.name}</div>
    <div className="text-sm text-slate-400">{p.qualification}</div>
    <div className="text-sm text-slate-300">{p.role}</div>
  </div>
);

export default function TeamPage() {
  return (
    <div className="bg-grid bg-[size:20px_20px] container-max py-32 min-h-screen">
      <h2 className="text-4xl sm:text-5xl font-bold text-center">
        Meet Our Team
      </h2>

      <h3 className="mt-12 text-2xl text-primary-300 font-semibold underline underline-offset-2">Faculty Coordinators</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4 pb-10">
        {faculty.map((p) => (
          <Card key={p.name} p={p} />
        ))}
      </div>

      <h3 className="mt-10 text-2xl text-primary-300 font-semibold underline underline-offset-2">Student Coordinators</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4 pb-10">
        {students.map((p) => (
          <Card key={p.name} p={p} />
        ))}
        <script>
          window.onbeforeunload = function () {window.scrollTo(0, 0)}
        </script>
      </div>

      <h3 className="mt-10 text-2xl text-primary-300 font-semibold underline underline-offset-2">Developers</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4 pb-10">
        {developers.map((p) => (
          <Card key={p.name} p={p} />
        ))}
        <script>
          window.onbeforeunload = function () {window.scrollTo(0, 0)}
        </script>
      </div>
    </div>
  );
}
