import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amMixedCircularDeck} from "@/lib/public-am-mixed-circular-deck";

export const metadata:Metadata={
  title:amMixedCircularDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare overlaps and unions, solve fixed-area and arc constraints and trace the true boundaries of tangent gaps and curved cutouts.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amMixedCircularDeck}/>;
}
