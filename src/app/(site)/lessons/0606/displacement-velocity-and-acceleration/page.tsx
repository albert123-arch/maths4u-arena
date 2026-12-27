import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amMotionDerivativesDeck} from "@/lib/public-am-motion-derivatives-deck";

export const metadata:Metadata={
  title:amMotionDerivativesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Move a particle on a straight track. Compare position, velocity and acceleration, test gradients and decide whether the particle reverses or gains speed.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amMotionDerivativesDeck}/>;
}
