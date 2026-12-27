import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1GeometricDeck} from "@/lib/public-p1-geometric-deck";

export const metadata:Metadata={
  title:p1GeometricDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Test a common ratio against observations, cancel two rows of terms and use the signed remainder to check a partial sum.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1GeometricDeck}/>;
}
