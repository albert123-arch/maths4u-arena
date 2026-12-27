import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1DerivativesDeck} from "@/lib/public-p1-derivatives-deck";

export const metadata:Metadata={
  title:p1DerivativesDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Approach a tangent with chords, trace first and second derivatives, and check real domains when applying the chain rule.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1DerivativesDeck}/>;
}
