import { useEffect, useState } from 'react'
import { FEST } from '../../data/config'

const target = new Date(FEST.countdownTarget).getTime()

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState(target - Date.now())
  useEffect(() => {
    const i = setInterval(() => setTimeLeft(target - Date.now()), 1000)
    return () => clearInterval(i)
  }, [])
  let t = Math.max(0, timeLeft)
  const d = Math.floor(t / (1000*60*60*24)); t -= d*1000*60*60*24
  const h = Math.floor(t / (1000*60*60)); t -= h*1000*60*60
  const m = Math.floor(t / (1000*60)); t -= m*1000*60
  const s = Math.floor(t / 1000)
  return { d, h, m, s }
}

export default function Countdown() {
  const { d, h, m, s } = useCountdown()
  const Item = ({label, value}) => (
    <div className="text-center">
      <div className="text-3xl sm:text-4xl font-extrabold">{value.toString().padStart(2,'0')}</div>
      <div className="text-slate-400 text-sm mt-1">{label}</div>
    </div>
  )
  return (
    <div className="glass inline-flex gap-6 px-6 py-4 rounded-2xl">
      <Item label="Days" value={d} />
      <Item label="Hours" value={h} />
      <Item label="Minutes" value={m} />
      <Item label="Seconds" value={s} />
    </div>
  )
}

// import { useEffect, useState } from 'react';
// import { FEST } from '../data/config'; // Corrected Path

// const target = new Date(FEST.countdownTarget).getTime();

// function useCountdown() {
//   const [timeLeft, setTimeLeft] = useState(target - Date.now());
//   useEffect(() => {
//     const i = setInterval(() => setTimeLeft(target - Date.now()), 1000);
//     return () => clearInterval(i);
//   }, []);
//   let t = Math.max(0, timeLeft);
//   const d = Math.floor(t / (1000 * 60 * 60 * 24));
//   t -= d * 1000 * 60 * 60 * 24;
//   const h = Math.floor(t / (1000 * 60 * 60));
//   t -= h * 1000 * 60 * 60;
//   const m = Math.floor(t / (1000 * 60));
//   t -= m * 1000 * 60;
//   const s = Math.floor(t / 1000);
//   return { d, h, m, s };
// }

// export default function Countdown() {
//   const { d, h, m, s } = useCountdown();
//   const Item = ({ label, value }) => (
//     <div className="text-center">
//       <div className="text-3xl sm:text-4xl font-extrabold">{value.toString().padStart(2, '0')}</div>
//       <div className="text-slate-400 text-sm mt-1">{label}</div>
//     </div>
//   );
//   return (
//     <div className="glass inline-flex gap-6 px-6 py-4 rounded-2xl">
//       <Item label="Days" value={d} />
//       <Item label="Hours" value={h} />
//       <Item label="Minutes" value={m} />
//       <Item label="Seconds" value={s} />
//     </div>
//   );
// }
