import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2ApproximateCountsDeck as deck} from "@/lib/public-s2-approximating-tests-for-counts-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Test binomial and Poisson counts with a continuity correction. Explore where exact and approximate conclusions disagree.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
