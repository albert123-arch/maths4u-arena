import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2IndependentCopiesDeck as deck} from "@/lib/public-s2-sums-and-differences-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"See when variances add, compare a repeated value with independent observations and remove shared terms before calculating spread.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
