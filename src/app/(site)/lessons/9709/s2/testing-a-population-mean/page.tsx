import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2MeanTestDeck as deck} from "@/lib/public-s2-testing-a-population-mean-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Test a population mean with known variance or a large sample. Move decision boundaries and compare standard errors and tail areas.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
