import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmHorizontalDeck} from "@/lib/public-fm-horizontal-circles-and-friction-deck";

export const metadata:Metadata={
  title:fmHorizontalDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Test static friction on a turntable and inside a rotating drum. Compare limiting speeds and explain when friction points outwards.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmHorizontalDeck}/>;
}
