import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3FootDeck} from "@/lib/public-p3-perpendicular-foot-deck";

export const metadata:Metadata={
  title:p3FootDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Construct the foot of a perpendicular, prove a distance is minimal and investigate a segment, a cuboid and a tetrahedron in three dimensions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3FootDeck}/>;
}
