import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2CartesianArcLengthDeck} from "@/lib/public-fp2-cartesian-arc-length-deck";

export const metadata:Metadata={
  title:fp2CartesianArcLengthDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Construct Cartesian arc length from chords and use exact speed factors, changes of variable and geometric checks.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2CartesianArcLengthDeck}/>;
}
