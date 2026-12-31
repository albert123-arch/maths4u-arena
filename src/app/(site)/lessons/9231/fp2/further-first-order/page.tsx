import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2FurtherFirstOrderDeck} from "@/lib/public-fp2-further-first-order-deck";

export const metadata:Metadata={
  title:fp2FurtherFirstOrderDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Choose an integrating factor from a logarithmic derivative and test exact solutions on their valid intervals, including singular endpoints.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2FurtherFirstOrderDeck}/>;
}
