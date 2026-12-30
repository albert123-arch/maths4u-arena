import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarFamiliesDeck} from "@/lib/public-fp1-polar-circles-cardioids-petals-deck";

export const metadata:Metadata={
  title:fp1PolarFamiliesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Recognise polar circles, cardioids and petals. Vary a constant or frequency to test symmetry, cusps and allowed angular intervals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarFamiliesDeck}/>;
}
