import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {regionsDeck} from "@/lib/public-regions-deck";

export const metadata:Metadata={
  title:regionsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Draw and interpret linear inequalities, shade unwanted half-planes and enumerate lattice points in a common region.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={regionsDeck}/>;
}
