import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2RateInferenceDeck as deck} from "@/lib/public-s2-poisson-mean-variance-and-rate-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Recover a Poisson mean from variance, probability ratios or an empty interval. Explore when the same point probability can come from two rates.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
