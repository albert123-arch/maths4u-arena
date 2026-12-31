import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2MatrixProblemsDeck} from "@/lib/public-fp2-mixed-matrices-deck";

export const metadata:Metadata={
  title:fp2MatrixProblemsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Select a method for linked matrix problems. Analyse exceptional systems, match eigenpairs and verify powers, inverses and shifted equations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2MatrixProblemsDeck}/>;
}
