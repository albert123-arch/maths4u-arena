import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {equationsDeck} from "@/lib/public-equations-deck";

export const metadata:Metadata={
  title:equationsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Balance equations, reverse number machines, clear denominators, expand brackets and solve equal powers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={equationsDeck}/>;
}
