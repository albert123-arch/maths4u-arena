import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalQuadraticDeck} from "@/lib/public-fp1-curves-quadratic-denominators-deck";

export const metadata:Metadata={
  title:fp1RationalQuadraticDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Explore simple and repeated poles, use the quotient rule to classify stationary points and check when rational curves cross a horizontal asymptote.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalQuadraticDeck}/>;
}
