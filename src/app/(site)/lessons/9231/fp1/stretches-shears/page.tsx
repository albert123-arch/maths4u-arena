import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1StretchesShearsDeck} from "@/lib/public-fp1-stretches-shears-deck";

export const metadata:Metadata={
  title:fp1StretchesShearsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Compare signed enlargements and stretches. Measure shear displacement and use the absolute determinant to recover an unknown area or parameter.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1StretchesShearsDeck}/>;
}
