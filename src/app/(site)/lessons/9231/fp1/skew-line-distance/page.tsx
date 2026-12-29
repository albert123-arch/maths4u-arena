import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SkewDistanceDeck} from "@/lib/public-fp1-skew-line-distance-deck";

export const metadata:Metadata={
  title:fp1SkewDistanceDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Compare a variable join with the shortest segment between two skew lines. Use a common normal, move both endpoints and handle parallel directions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SkewDistanceDeck}/>;
}
