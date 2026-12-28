import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1IntegralAreasDeck} from "@/lib/public-p1-integral-areas-deck";

export const metadata:Metadata={
  title:p1IntegralAreasDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Bracket an area with strips, split curves at crossings, integrate positive differences and test horizontal slices.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1IntegralAreasDeck}/>;
}
