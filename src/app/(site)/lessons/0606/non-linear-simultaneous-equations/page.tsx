import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amProductSystemsDeck} from "@/lib/public-am-product-systems-deck";

export const metadata:Metadata={
  title:amProductSystemsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Solve non-linear simultaneous equations with sums, products and ratios. Check restrictions and find every real ordered pair.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amProductSystemsDeck}/>;
}
