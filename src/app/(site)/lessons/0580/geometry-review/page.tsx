import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {geometryReviewDeck} from "@/lib/public-geometry-review-deck";

export const metadata:Metadata={
  title:geometryReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review lines, angles and shapes with original geometry problems, proof, counterexamples and ruler-and-compass work.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={geometryReviewDeck}/>;
}
