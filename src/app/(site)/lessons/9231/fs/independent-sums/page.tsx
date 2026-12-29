import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPgfSumsDeck} from "@/lib/public-fs-independent-sums-deck";

export const metadata:Metadata={
  title:fsPgfSumsDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Test independence, combine matching pairs, add binomial or Poisson counts and recover one of two waiting times.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPgfSumsDeck}/>;
}
