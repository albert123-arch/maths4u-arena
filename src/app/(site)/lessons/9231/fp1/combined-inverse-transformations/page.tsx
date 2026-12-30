import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1CompositionsDeck} from "@/lib/public-fp1-combined-inverse-transformations-deck";

export const metadata:Metadata={
  title:fp1CompositionsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Build ordered products, reconstruct a matrix from images, undo a sequence of plane transformations and recover an original area.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1CompositionsDeck}/>;
}
