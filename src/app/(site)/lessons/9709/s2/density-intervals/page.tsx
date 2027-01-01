import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2DensityIntervalDeck as deck} from "@/lib/public-s2-density-intervals-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Calculate probabilities by integrating over the supported interval. Compare shaded regions, conditional probabilities and repeated draws.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
