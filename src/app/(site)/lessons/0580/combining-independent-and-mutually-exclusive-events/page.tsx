import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {eventsDeck} from "@/lib/public-events-deck";

export const metadata:Metadata={
  title:eventsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Use Venn diagrams, trees and repeated trials to decide when to add or multiply probabilities. Explore independent and mutually exclusive events.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={eventsDeck}/>;
}
