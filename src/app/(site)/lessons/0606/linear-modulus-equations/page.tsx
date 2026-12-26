import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLinearModulusDeck} from "@/lib/public-am-linear-modulus-deck";

export const metadata:Metadata={
  title:amLinearModulusDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Reflect a line, compare its intersections and solve linear modulus equations using exact sign cases and substitution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLinearModulusDeck}/>;
}
