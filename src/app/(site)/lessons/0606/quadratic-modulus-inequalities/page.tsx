import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amQuadraticBandsDeck} from "@/lib/public-am-quadratic-bands-deck";

export const metadata:Metadata={
  title:amQuadraticBandsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Solve quadratic modulus inequalities with signed levels, exact boundaries and test inputs. Explore tangencies and integer solutions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amQuadraticBandsDeck}/>;
}
