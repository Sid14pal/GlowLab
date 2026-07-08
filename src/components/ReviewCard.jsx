import React from 'react';
import { Check } from 'lucide-react';
import Rating from './Rating';

export const ReviewCard = ({ review, className = '' }) => {
  const { author, rating, date, text, title, verified = true, avatar } = review;

  return (
    <div className={`p-6 rounded-[16px] bg-card-white border border-border-light shadow-soft flex flex-col justify-between ${className}`}>
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            {avatar ? (
              <img 
                src={avatar} 
                alt={`${author}'s avatar`}
                className="w-10 h-10 rounded-full object-cover border border-borders"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-accent-light text-secondary flex items-center justify-center font-bold text-xs uppercase">
                {author.split(' ').map(n => n[0]).join('')}
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-text-dark font-body">{author}</p>
              <div className="flex items-center space-x-1.5 mt-0.5">
                {verified && (
                  <span className="inline-flex items-center text-[10px] text-secondary font-medium tracking-wide uppercase">
                    <Check className="w-2.5 h-2.5 mr-0.5 text-secondary" />
                    Verified Buyer
                  </span>
                )}
              </div>
            </div>
          </div>
          <span className="text-xs text-muted-gray">{date}</span>
        </div>
        <Rating value={rating} count={0} showText={false} className="mb-2" />
        {title && (
          <h4 className="text-sm font-semibold font-body text-text-dark mb-1">
            {title}
          </h4>
        )}
        <p className="text-sm text-muted-gray leading-relaxed font-body">
          {text}
        </p>
      </div>
    </div>
  );
};

export default ReviewCard;
