import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsInferenceProblemsDeck} from "@/lib/public-fs-mixed-inference-problems-deck";

export const metadata:Metadata={
  title:fsInferenceProblemsDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Solve linked inference problems from workshop and survey data. Choose the method, test the claim, recover intervals and evaluate the conclusion.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsInferenceProblemsDeck}/>;
}
