import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1BinomialModelsDeck} from "@/lib/public-s1-binomial-models-deck";

export const metadata:Metadata={
  title:s1BinomialModelsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Compare redraws, count success patterns and use a Binostat to explore exact probabilities, tails and intervals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1BinomialModelsDeck}/>;
}
