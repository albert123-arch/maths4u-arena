import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarIntersectionsDeck} from "@/lib/public-fp1-polar-intersections-deck";

export const metadata:Metadata={
  title:fp1PolarIntersectionsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Find non-zero intersections, check the pole separately and locate changes in radial order. Compare curves with moving circles and straight lines.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarIntersectionsDeck}/>;
}
