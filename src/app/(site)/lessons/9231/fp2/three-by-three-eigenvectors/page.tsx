import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2SpatialEigenvectorsDeck} from "@/lib/public-fp2-three-by-three-eigenvectors-deck";

export const metadata:Metadata={
  title:fp2SpatialEigenvectorsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Factor a characteristic cubic, solve for each eigenvector and compare three-dimensional images with the predicted scales.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2SpatialEigenvectorsDeck}/>;
}
