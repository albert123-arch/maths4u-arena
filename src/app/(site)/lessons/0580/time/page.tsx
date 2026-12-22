import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {timeDeck} from "@/lib/public-time-deck";

export const metadata:Metadata={
  title:timeDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Practise analogue and digital clocks, overnight journeys, earnings and timetable decisions using original interactive examples.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={timeDeck}/>;
}
