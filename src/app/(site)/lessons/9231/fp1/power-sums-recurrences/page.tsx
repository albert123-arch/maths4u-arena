import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RootsPowerSumsDeck} from "@/lib/public-fp1-power-sums-recurrences-deck";

export const metadata:Metadata={
  title:fp1RootsPowerSumsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Build power-sum recurrences from quadratic, cubic and quartic equations, check starting values and extend to negative powers when allowed.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RootsPowerSumsDeck}/>;
}
