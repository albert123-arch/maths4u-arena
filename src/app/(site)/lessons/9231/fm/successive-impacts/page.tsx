import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmSuccessiveDeck} from "@/lib/public-fm-successive-impacts-deck";

export const metadata:Metadata={
  title:fmSuccessiveDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Compare event times, signed velocities and later collisions in one dimension.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmSuccessiveDeck}/>;
}
