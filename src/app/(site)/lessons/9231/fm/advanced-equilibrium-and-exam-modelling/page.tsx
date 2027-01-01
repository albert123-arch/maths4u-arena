import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmEquilibriumReviewDeck} from "@/lib/public-fm-advanced-equilibrium-and-exam-modelling-deck";

export const metadata:Metadata={
  title:fmEquilibriumReviewDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Test five rigid-body designs with an adjustable centre of mass, pin and cable reactions, movable loads and competing limits.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmEquilibriumReviewDeck}/>;
}
