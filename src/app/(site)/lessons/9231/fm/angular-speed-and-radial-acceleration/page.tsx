import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmAngularDeck} from "@/lib/public-fm-angular-speed-and-radial-acceleration-deck";

export const metadata:Metadata={
  title:fmAngularDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Animate circular motion, compare an arc with a chord and resolve velocity, acceleration and inward force at any point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmAngularDeck}/>;
}
