import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicInverseDeck} from "@/lib/public-fp2-inverse-hyperbolic-functions-deck";

export const metadata:Metadata={
  title:fp2HyperbolicInverseDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Reflect six hyperbolic functions on equal scales. Select principal values, preserve open endpoints and separate inverses from reciprocals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicInverseDeck}/>;
}
