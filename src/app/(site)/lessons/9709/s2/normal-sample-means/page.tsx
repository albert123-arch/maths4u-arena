import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2NormalMeansDeck as deck} from "@/lib/public-s2-normal-sample-means-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Simulate 600 means from a normal population. Use exact sampling laws for probabilities, inverse problems and sample size design.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
