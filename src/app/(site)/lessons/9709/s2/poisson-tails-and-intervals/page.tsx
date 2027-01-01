import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2CountIntervalsDeck as deck} from "@/lib/public-s2-poisson-tails-and-intervals-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Translate count boundaries into Poisson tails, intervals and conditional probabilities by moving the cutoffs on a bar chart.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
