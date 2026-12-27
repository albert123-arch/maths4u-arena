import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amModulusGraphsDeck} from "@/lib/public-am-modulus-graphs-deck";

export const metadata:Metadata={
  title:amModulusGraphsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Sketch folded lines and parabolas, distinguish crossings from touches and recover equations from marked points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amModulusGraphsDeck}/>;
}
