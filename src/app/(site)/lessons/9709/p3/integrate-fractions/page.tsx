import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3IntegrateFractionsDeck} from "@/lib/public-p3-integrate-fractions-deck";

export const metadata:Metadata={
  title:p3IntegrateFractionsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Decompose rational functions, combine logarithms and inverse tangents and check exact bounds for poles.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3IntegrateFractionsDeck}/>;
}
