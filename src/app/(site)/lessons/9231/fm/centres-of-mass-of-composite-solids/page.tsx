import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmSolidCentresDeck} from "@/lib/public-fm-centres-of-mass-of-composite-solids-deck";

export const metadata:Metadata={
  title:fmSolidCentresDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Rotate joined solids, compare shells and solids and check centres of mass using an axial section.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmSolidCentresDeck}/>;
}
