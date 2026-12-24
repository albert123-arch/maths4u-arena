import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {shapeReview8Deck} from "@/lib/public-s8-shapes-and-symmetry-review-deck";

export const metadata:Metadata={
  title:shapeReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Check properties, measurements, polyhedra and scaled projections, then compare two arched sign designs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={shapeReview8Deck}/>;
}
