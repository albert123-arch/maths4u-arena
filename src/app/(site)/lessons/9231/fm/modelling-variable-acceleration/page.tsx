import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmMotionModelDeck} from "@/lib/public-fm-modelling-variable-acceleration-deck";

export const metadata:Metadata={
  title:fmMotionModelDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Link signed position, velocity and resultant force, measure displacement and impulse, and choose a variable for Newton’s second law.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmMotionModelDeck}/>;
}
