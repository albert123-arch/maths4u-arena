import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicAdditionDeck} from "@/lib/public-fp2-hyperbolic-addition-deck";

export const metadata:Metadata={
  title:fp2HyperbolicAdditionDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Compare the hyperbolic addition and subtraction laws. Rebuild double and triple arguments and use exact product identities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicAdditionDeck}/>;
}
