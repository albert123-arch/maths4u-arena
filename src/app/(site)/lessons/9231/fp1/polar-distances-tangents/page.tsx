import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarExtremaDeck} from "@/lib/public-fp1-polar-distances-tangents-deck";

export const metadata:Metadata={
  title:fp1PolarExtremaDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Compare distance from the pole with axis projections. Locate extrema at endpoints and stationary points and find tangents, normals and a limiting tangent at a cusp.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarExtremaDeck}/>;
}
