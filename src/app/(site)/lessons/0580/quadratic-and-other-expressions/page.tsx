import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {quadraticsDeck} from "@/lib/public-quadratics-deck";

export const metadata:Metadata={
  title:quadraticsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Expand, factorise and solve using product grids, a rotatable cuboid, signed factor pairs and an interactive zero-product graph.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={quadraticsDeck}/>;
}
