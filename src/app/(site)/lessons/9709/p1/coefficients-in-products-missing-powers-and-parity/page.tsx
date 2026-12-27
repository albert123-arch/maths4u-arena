import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1BinomialProductsDeck} from "@/lib/public-p1-binomial-products-deck";

export const metadata:Metadata={
  title:p1BinomialProductsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Combine all pairs of powers in a product, explain cancellation in sums and differences and choose an expansion depth for reciprocal shifts.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1BinomialProductsDeck}/>;
}
