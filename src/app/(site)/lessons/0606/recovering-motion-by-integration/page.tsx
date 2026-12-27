import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amMotionIntegralsDeck} from "@/lib/public-am-motion-integrals-deck";

export const metadata:Metadata={
  title:amMotionIntegralsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Recover velocity and position on a straight track by integrating, changing starting values and comparing signed changes with readings taken at different times.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amMotionIntegralsDeck}/>;
}
