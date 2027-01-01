import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2SamplingMeansDeck as deck} from "@/lib/public-s2-sample-means-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Build an exact sampling distribution, compare the mean with the total, and set a standard error target for independent observations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
