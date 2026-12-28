import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3LogarithmLawsDeck} from "@/lib/public-p3-logarithm-laws-deck";

export const metadata:Metadata={
  title:p3LogarithmLawsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Read exact logarithms as exponents, combine terms in one base and preserve the original positive arguments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3LogarithmLawsDeck}/>;
}
