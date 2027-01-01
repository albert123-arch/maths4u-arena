import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmElasticExamDeck} from "@/lib/public-fm-advanced-elasticity-and-exam-modelling-deck";

export const metadata:Metadata={
  title:fmElasticExamDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Solve linked elasticity problems from motion readings, recheck friction after a stop and test a clearance limit before accepting a turn.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmElasticExamDeck}/>;
}
