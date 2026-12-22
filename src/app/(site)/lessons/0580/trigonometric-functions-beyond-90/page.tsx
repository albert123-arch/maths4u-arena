import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {trigGraphsDeck} from "@/lib/public-trig-graphs-deck";

export const metadata:Metadata={
  title:trigGraphsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Trace a unit circle, explore the three trigonometric graphs and solve equations on a full turn with this interactive 0580 Extended lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={trigGraphsDeck}/>;
}
