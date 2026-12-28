import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3RateFamiliesDeck} from "@/lib/public-p3-integrating-a-rate-deck";

export const metadata:Metadata={
  title:p3RateFamiliesDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Recover a family of solutions from its gradient, check exponential, logarithmic and trigonometric factors and measure a change independent of the constant.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3RateFamiliesDeck}/>;
}
