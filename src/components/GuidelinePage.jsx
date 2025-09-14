import { useParams, Link } from 'react-router-dom';
import { events } from '../data/events.js';
import { hackathon, KURUKSHETRA, GIGABIT, STRATEGEM, PRAYOG, AnimationX } from '../data/gudeline.js';

const guidelineMap = {
  hackathon,
  kurukshetra: KURUKSHETRA,
  gigabit: GIGABIT,
  strategem: STRATEGEM,
  animationx: AnimationX,
  prayog: PRAYOG,
  starnight: [],
};

export default function GuidelinePage() {
  const { eventId } = useParams();
  const event = events.find(e => e.id === eventId);
  const guidelines = guidelineMap[eventId];

  if (!event) {
    return (
      <div className="container-max py-32 min-h-screen text-center">
        <h1 className="text-4xl font-bold text-red-500">Event Not Found</h1>
        <p className="mt-4 text-slate-300">The event you are looking for does not exist.</p>
        <Link to="/" className="mt-8 inline-block bg-primary-600 px-6 py-2 rounded-lg">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="container-max py-32 min-h-screen">
      <h1 className="text-4xl font-bold mb-4">Guidelines for {event.title}</h1>
      <p className="text-slate-400 mb-8">{event.short}</p>

      {/* <div className="my-8 p-6 glass rounded-xl">
        <h2 className="text-2xl font-bold text-primary-300 mb-4">Brochure</h2>
        <div className="w-full h-96 bg-slate-800 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-600">
          <p className="text-slate-400">Event Brochure Placeholder</p>
        </div>
      </div> */}

      <div>
        <h2 className="text-3xl font-bold text-primary-300 mb-6">Rules and Regulations</h2>
        <div className="space-y-6 text-slate-300 prose prose-invert max-w-none">
            {guidelines && guidelines.length > 0 ? (
                guidelines.map((rule, index) => (
                  <div key={index} className="p-4 rounded-lg bg-white/5">
                      <h3 className="font-bold text-lg text-primary-300 not-prose">{rule.title}</h3>
                      <div className="text-slate-300" dangerouslySetInnerHTML={{ __html: rule.description }} />
                  </div>
                ))
            ) : (
                <p>No specific guidelines have been added for this event yet. Please check back later.</p>
            )}
        </div>
      </div>
    </div>
  );
}
