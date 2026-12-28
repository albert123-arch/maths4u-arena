import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1InverseBinomialDeck} from "@/lib/public-s1-inverse-binomial-deck";

export const metadata:Metadata={
  title:s1InverseBinomialDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Recover binomial parameters, reflect variance branches and check the integers on each side of a probability threshold.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1InverseBinomialDeck}/>;
}
