import type { Metadata } from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rootsDeck} from "@/lib/public-power-deck";

export const metadata: Metadata = {
  title: rootsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description: "Build squares and cubes, investigate odd numbers and use prime groups to find exact roots.",
  robots: {index:false,follow:true}
};

export default function PowersAndRoots(){
  return <LessonPage deck={rootsDeck}/>;
}
