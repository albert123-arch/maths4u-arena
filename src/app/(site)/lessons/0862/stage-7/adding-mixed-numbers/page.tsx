import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {mixedSumsDeck} from "@/lib/public-s7-mixed-sums-deck";

export const metadata:Metadata={
  title:mixedSumsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Exchange equal parts for wholes, estimate a perimeter, check a wall fit and explore an upper bound for three mixed numbers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={mixedSumsDeck}/>;
}
