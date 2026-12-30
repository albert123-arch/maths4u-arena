import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarBetweenDeck} from "@/lib/public-fp1-polar-between-curves-deck";

export const metadata:Metadata={
  title:fp1PolarBetweenDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Measure annular sectors, crescents, common regions and circular segments by comparing radial bounds on each ray.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarBetweenDeck}/>;
}
