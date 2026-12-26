import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCubicGraphsDeck} from "@/lib/public-am-cubic-graphs-deck";

export const metadata:Metadata={
  title:amCubicGraphsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Sketch a factored cubic and its modulus, label the intercepts and investigate the effects of scaling and repeated roots.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCubicGraphsDeck}/>;
}
