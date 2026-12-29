import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InductionBoundsDeck} from "@/lib/public-fp1-induction-bounds-deck";

export const metadata:Metadata={
  title:fp1InductionBoundsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Prove bounds before deciding the sign of a change, test a bounded alternating sequence and compare a power with a square.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InductionBoundsDeck}/>;
}
