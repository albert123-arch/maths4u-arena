import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amSectorAreasDeck} from "@/lib/public-am-sector-areas-deck";

export const metadata:Metadata={
  title:amSectorAreasDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Recover sector areas from turns and arc lengths. Rearrange wedges and test whether one or two radii fit a fixed area and perimeter.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amSectorAreasDeck}/>;
}
