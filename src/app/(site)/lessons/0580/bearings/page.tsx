import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {bearingsDeck} from "@/lib/public-bearings-deck";

export const metadata:Metadata={
  title:bearingsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Read three-figure bearings clockwise from north, draw return directions and use a scaled trail map in this 60-minute IGCSE 0580 lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={bearingsDeck}/>;
}
