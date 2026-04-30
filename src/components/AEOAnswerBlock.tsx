// components/AEOAnswerBlock.tsx — CREATE THIS COMPONENT
export function AEOAnswerBlock({ question, answer }: { question: string, answer: string }) {
     return (
       <div className="answer-block" itemScope itemType="https://schema.org/Answer">
         <h2>{question}</h2>
         {/* 40-60 word direct answer at the TOP — this is what AI scrapes */}
         <p className="direct-answer" itemProp="text">
           {answer}
         </p>
       </div>
     )
   }