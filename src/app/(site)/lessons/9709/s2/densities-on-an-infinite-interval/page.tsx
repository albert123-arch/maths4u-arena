import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2InfiniteIntervalDeck as deck} from "@/lib/public-s2-densities-on-an-infinite-interval-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Integrate a probability density on a half-line. Explore tails, percentiles, waiting times and the conditions for finite moments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
