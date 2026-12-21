import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {probabilityReviewDeck} from "@/lib/public-probability-review-deck";

export const metadata:Metadata={
  title:probabilityReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review probability with interactive experiments, sample spaces, Venn diagrams and trees. Solve original mixed and exam-style problems in a 60-minute lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={probabilityReviewDeck}/>;
}
