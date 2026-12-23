import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {vectorsReviewDeck} from "@/lib/public-vectors-and-transformations-review-deck";

export const metadata:Metadata={
  title:vectorsReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review transformations, magnitudes, signed factors and geometric proofs with interactive grids, a timed challenge and a final lesson check.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={vectorsReviewDeck}/>;
}
