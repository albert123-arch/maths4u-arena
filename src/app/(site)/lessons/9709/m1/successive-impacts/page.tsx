import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1SuccessiveImpactsDeck} from "@/lib/public-m1-successive-impacts-deck";

export const metadata:Metadata={
  title:m1SuccessiveImpactsDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Animate two impacts on one line. Reuse the intermediate velocity, compare all three momenta and predict whether a further encounter occurs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1SuccessiveImpactsDeck}/>;
}
