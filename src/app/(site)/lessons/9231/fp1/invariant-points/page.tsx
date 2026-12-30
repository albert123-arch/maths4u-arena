import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InvariantPointsDeck} from "@/lib/public-fp1-invariant-points-deck";

export const metadata:Metadata={
  title:fp1InvariantPointsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Identify fixed points by checking both coordinates, solve for exceptional matrix parameters and compare invariant lines with lines of fixed points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InvariantPointsDeck}/>;
}
