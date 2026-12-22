import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {parabolaDeck} from "@/lib/public-parabola-deck";

export const metadata:Metadata={
  title:parabolaDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Plot and reflect parabolas, interpret roots and turning points, and investigate the width of a curved opening.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={parabolaDeck}/>;
}
