import { ReactNode } from "react";

interface FlipCardProps {
  front: ReactNode;
  back: ReactNode;
  className?: string;
}

const FlipCard = ({ front, back, className = "" }: FlipCardProps) => {
  return (
    <div className={`flip-card group ${className}`}>
      <div className="flip-card-inner">
        <div className="flip-card-front">
          {front}
        </div>
        <div className="flip-card-back">
          {back}
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
