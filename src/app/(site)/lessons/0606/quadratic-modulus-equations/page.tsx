import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amQuadraticModulusDeck} from "@/lib/public-am-quadratic-modulus-deck";

export const metadata:Metadata={
  title:amQuadraticModulusDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Reflect a parabola, compare its two signed levels, find exact solutions and decide which roots lie in a given interval.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amQuadraticModulusDeck}/>;
}
