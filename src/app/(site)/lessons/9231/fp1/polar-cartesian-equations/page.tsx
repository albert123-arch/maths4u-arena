import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarEquationsDeck} from "@/lib/public-fp1-polar-cartesian-equations-deck";

export const metadata:Metadata={
  title:fp1PolarEquationsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Convert polar and Cartesian equations for lines, circles and hyperbolas. Keep the pole and the angular restrictions under review.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarEquationsDeck}/>;
}
