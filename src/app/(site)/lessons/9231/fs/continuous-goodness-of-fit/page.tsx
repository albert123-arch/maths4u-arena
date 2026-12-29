import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiContinuousDeck} from "@/lib/public-fs-continuous-goodness-of-fit-deck";

export const metadata:Metadata={
  title:fsChiContinuousDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Build expected frequencies from areas and cumulative probabilities. Compare continuous models with unequal intervals and open tails.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiContinuousDeck}/>;
}
