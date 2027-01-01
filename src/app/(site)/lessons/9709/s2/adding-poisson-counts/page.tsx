import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2PoissonTotalsDeck as deck} from "@/lib/public-s2-adding-poisson-counts-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Pool independent Poisson counts, condition on a total and spot repeated observations or shared regions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
