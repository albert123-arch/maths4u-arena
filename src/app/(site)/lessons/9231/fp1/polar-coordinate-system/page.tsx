import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarCoordinatesDeck} from "@/lib/public-fp1-polar-coordinate-system-deck";

export const metadata:Metadata={
  title:fp1PolarCoordinatesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Use directed angles, radii and projections to convert between polar and Cartesian coordinates and check quadrants.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarCoordinatesDeck}/>;
}
