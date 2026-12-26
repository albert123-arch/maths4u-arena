import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amRangeDeck} from "@/lib/public-am-range-deck";

export const metadata:Metadata={
  title:amRangeDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Sketch a parabola from its vertex and intercepts. Move the domain and decide which heights are included in the range.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amRangeDeck}/>;
}
