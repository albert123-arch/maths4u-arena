import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2CountEventsDeck as deck} from "@/lib/public-s2-poisson-probabilities-and-count-events-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Match Poisson events to exact counts and calculate their probabilities. Explore time windows, adjacent terms and probability cards.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
