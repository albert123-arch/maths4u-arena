import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2EigenPairsDeck} from "@/lib/public-fp2-two-by-two-eigenvectors-deck";

export const metadata:Metadata={
  title:fp2EigenPairsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Compare a vector with its image, solve a characteristic equation and distinguish a zero eigenvalue from the zero vector.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2EigenPairsDeck}/>;
}
