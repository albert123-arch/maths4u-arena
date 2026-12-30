import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ImplicitSecondDeck} from "@/lib/public-fp2-implicit-second-derivatives-deck";

export const metadata:Metadata={
  title:fp2ImplicitSecondDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Find second derivatives on implicit curves, compare tangents with local quadratic approximations and classify stationary points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ImplicitSecondDeck}/>;
}
