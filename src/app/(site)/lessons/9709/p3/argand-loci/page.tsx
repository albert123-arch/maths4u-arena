import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ArgandLociDeck} from "@/lib/public-p3-argand-loci-deck";

export const metadata:Metadata={
  title:p3ArgandLociDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Sketch circles, perpendicular bisectors, rays and shaded regions on an Argand diagram and test which boundary points belong.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ArgandLociDeck}/>;
}
