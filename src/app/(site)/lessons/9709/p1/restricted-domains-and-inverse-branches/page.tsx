import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1BranchesDeck} from "@/lib/public-p1-branches-deck";

export const metadata:Metadata={
  title:p1BranchesDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Identify one-one functions, reverse a chain of operations, choose the correct inverse branch and track its domain and range.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1BranchesDeck}/>;
}
