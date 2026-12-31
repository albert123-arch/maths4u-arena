import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2InfiniteComplexSumsDeck} from "@/lib/public-fp2-infinite-complex-summations-deck";

export const metadata:Metadata={
  title:fp2InfiniteComplexSumsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Distinguish a cycle from a limit, sum weighted waves, recover a ratio and measure the exact remainder.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2InfiniteComplexSumsDeck}/>;
}
