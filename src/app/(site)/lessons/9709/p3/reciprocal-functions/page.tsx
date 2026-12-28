import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ReciprocalFunctionsDeck} from "@/lib/public-p3-reciprocal-functions-deck";

export const metadata:Metadata={
  title:p3ReciprocalFunctionsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Explore the six trigonometric graphs over several turns, check signs and exclusions and build the two reciprocal identities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ReciprocalFunctionsDeck}/>;
}
