import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {furtherEquationsReviewDeck} from "@/lib/public-further-equations-review-deck";

export const metadata:Metadata={
  title:furtherEquationsReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Practise simultaneous equations, inequalities, graphical regions, quadratics and algebraic fractions in an interactive 60-minute 0580 review.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={furtherEquationsReviewDeck}/>;
}
