import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1RevolutionDeck} from "@/lib/public-p1-revolution-deck";

export const metadata:Metadata={
  title:p1RevolutionDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Rotate 3D solids, inspect discs and washers and use the correct variable to find volumes around either coordinate axis.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1RevolutionDeck}/>;
}
