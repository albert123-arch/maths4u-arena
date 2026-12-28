import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3PolarCalculationsDeck} from "@/lib/public-p3-polar-calculations-deck";

export const metadata:Metadata={
  title:p3PolarCalculationsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Use rotations and scale factors to multiply, divide and find square roots in polar and exponential form.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3PolarCalculationsDeck}/>;
}
