import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ImplicitSeriesDeck} from "@/lib/public-fp2-implicit-series-deck";

export const metadata:Metadata={
  title:fp2ImplicitSeriesDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Build a derivative table from a differential relation, track implicit branches and verify the surviving Maclaurin coefficients.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ImplicitSeriesDeck}/>;
}
