import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmLaminasDeck} from "@/lib/public-fm-centres-of-mass-of-composite-laminas-deck";

export const metadata:Metadata={
  title:fmLaminasDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Find centres of mass of laminas with cut-outs, sectors and changes of density.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmLaminasDeck}/>;
}
