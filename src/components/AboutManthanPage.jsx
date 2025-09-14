import {event_title} from "../data/events.js";
export default function AboutManthanPage() {
  return (
    <div className="bg-grid bg-[size:40px_40px] container-max py-32 md:px-10">

      <h1 className="text-center z-[10] text-4xl font-bold text-primary-300 p-5">About {event_title}</h1>
      <div className="max-w-4xl px-5 md:px-10 glass mx-auto mt-10 py-10 md:py-16">
        <p className="text-slate-400 text-lg leading-7">
            Get ready—<span className="text-slate-300 font-medium">Manthan'25</span> is here to electrify the campus! Powered by the dynamic energy of <span className="text-slate-300 font-medium">DISHA – The Guidance</span> at COER University, Manthan isn't just a fest—it's a celebration of imagination, tech wizardry, and out-of-the-box ideas that brings every student together for a weekend of pure excitement.
        </p>
        <p className="text-slate-400 text-lg mt-5 leading-7">Manthan has been the heartbeat of campus innovation, and this year it's bigger, brighter, and more thrilling than ever. We're raising the bar with an unforgettable lineup of seven epic events where creativity collides with competition and friendships are forged in the spirit of the fest.</p>

        <h2 className="text-slate-300 text-2xl font-semibold mt-10">Events :</h2>
        <ul className="text-slate-400 text-lg mt-6 leading-7 list-disc pl-5 md:pl-16 flex flex-col gap-4">
          <li><strong className="text-slate-300">National Hackathon</strong> – Dive in and code your way to glory! Solve real challenges, flex your skills, and team up for breakthrough solutions.</li>
          <li><strong className="text-slate-300">Star Night </strong> – Cap off the fest with a laughter-packed evening as a famous stand-up comedian takes center stage and brings the house down. It’s the perfect way to celebrate, connect, and wind up Manthan’25 with friends and epic memories.</li>
          <li><strong className="text-slate-300">Strategem – Startup Pitch</strong> – Bring your boldest ideas! Hustle, pitch, and dazzle judges—who knows, your startup could be the next sensation.</li>
          <li><strong className="text-slate-300">Gigabit – Coding Challenge</strong> – Speed. Smarts. Logic. Take on fierce rivals in the ultimate test for coding champions.</li>
          <li><strong className="text-slate-300">Kurukshetra – Esports Arena</strong> – Game on! Join electrifying battles in a gaming extravaganza that will keep fans on the edge of their seats.</li>
          <li><strong className="text-slate-300">Animation X – UI/UX & Motion</strong> (<span className="text-primary-700 font-medium floating-card underline underline-offset-2">making its debut this year!</span>) – Designers unite for a high-voltage fusion of art, tech, and motion. Time to get creative and show off your flair.</li>
          <li><strong className="text-slate-300">Pryog – Project Expo</strong> – Turn heads with your innovative project and prove your talent to a crowd of passionate makers and experts.</li>
        </ul>

        <p className="text-slate-400 text-lg mt-5 leading-7">From sunrise to starlight, every moment at Manthan'25 pulses with music, creativity, tech-talks, and camaraderie. Whether you're here to compete, create, or just cheer your friends, this is the place where the future gets imagined—and memories are made for life.</p>

        <p className="text-slate-400 text-lg mt-5 leading-7">So mark your calendar, bring your crew, and step into the vibe that's all-about dreamers, doers, and festival legends. Welcome to Manthan'25—where every second is epic, and COER University comes alive!</p>
      </div>
    </div>
  );
}
