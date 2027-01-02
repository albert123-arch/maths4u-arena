import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2ErrorProbabilitiesDeck as deck} from "@/lib/public-s2-error-probabilities-and-power-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Calculate Type I and Type II probabilities for normal means, binomial trials and Poisson counts. Explore detection as an optional extension.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
