import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {stageEightFactorsDeck} from "@/lib/public-s8-factors-multiples-and-primes-deck";

export const metadata:Metadata={
  title:stageEightFactorsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Explore factor trees and prime powers. Choose HCF or LCM for a practical problem and justify a general rule.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={stageEightFactorsDeck}/>;
}
