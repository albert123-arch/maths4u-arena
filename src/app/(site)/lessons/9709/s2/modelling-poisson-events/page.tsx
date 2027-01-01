import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2PoissonProcessDeck as deck} from "@/lib/public-s2-modelling-poisson-events-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Test when a Poisson model is plausible with simulated arrivals, scaled time and area, overlapping windows and repeated observations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
