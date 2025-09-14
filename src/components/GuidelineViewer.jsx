import { useEffect, useState } from "react";
import mammoth from "mammoth";
import { parseGuidelines } from "../utils/parseGuidelines";
import EventCard from "./EventCard";
import GuidelineModal from "./GuidelineModal";

export default function App() {
  const [events, setEvents] = useState({});
  const [openEvent, setOpenEvent] = useState(null);

  useEffect(() => {
    async function fetchDoc() {
      try {
        const response = await fetch("/guidelines.docx");
        if (!response.ok) throw new Error("File not found");

        const arrayBuffer = await response.arrayBuffer();
        const { value } = await mammoth.extractRawText({ arrayBuffer });
        const parsed = parseGuidelines(value);

        console.log(parsed);
        setEvents(parsed);
      } catch (err) {
        console.error("Error loading guidelines:", err);
      }
    }
    fetchDoc();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-purple-600">Manthan’25 Guidelines</h1>

      <div className="grid md:grid-cols-2 gap-4">
        {Object.keys(events).map((eventKey) => (
          <EventCard 
            key={eventKey}
            onViewGuideline={() => setOpenEvent(eventKey)} />
        ))}
      </div>

      {openEvent && (
        <GuidelineModal open={true} onClose={() => setOpenEvent(null)} title={events[openEvent].title} rules={events[openEvent].rules} />
      )}
    </div>
  );
}
