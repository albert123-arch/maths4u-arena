import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPgfMomentsDeck} from "@/lib/public-fs-pgf-mean-and-variance-deck";

export const metadata:Metadata={
  title:fsPgfMomentsDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Differentiate before substituting, reconstruct missing probabilities and test how changing spread affects a fixed mean.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPgfMomentsDeck}/>;
}
