import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarSectorDeck} from "@/lib/public-fp1-polar-sector-area-deck";

export const metadata:Metadata={
  title:fp1PolarSectorDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Build the polar area formula from circular slices, choose bounds and use symmetry to measure a circle, a petal and a cardioid.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarSectorDeck}/>;
}
