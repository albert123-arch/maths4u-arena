import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {inequalitiesDeck} from "@/lib/public-inequalities-deck";

export const metadata:Metadata={
  title:inequalitiesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Read and build number lines, test integer endpoints, solve linear inequalities and check practical limits.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={inequalitiesDeck}/>;
}
