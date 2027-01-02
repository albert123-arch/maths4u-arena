import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p2StandardIntegralsDeck as deck} from "@/lib/public-p2-standard-integrals-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Reverse differentiation for linear arguments. Explore continuous intervals, changing rates and the difference between net change and final value.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
