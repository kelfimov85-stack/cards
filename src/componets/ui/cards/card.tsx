import { useState } from 'react';
import '../css/card.css';
import '../css/cardLike.css'


export interface CardProps{
    id?: number;
    title?: string;
    bio?:string;
    imageUrl?: string;
    showLike?: boolean;
}

export function Card({title, bio, imageUrl, showLike} : CardProps){
  const [isLike, setIsLike] = useState(false)
  
  return (
    <div className="profile-card">
      <div className="profile-card__image-wrapper">
        <img
          src={imageUrl}
          alt={title}
          className="profile-card__image"
        />
      </div>
      <div className="profile-card__content">
        <h2 className="profile-card__title">{title}</h2>
        <p className="profile-card__bio">{bio}</p>
        {showLike && (
          <button
            className="profile-card__like-btn"
            onClick={() => setIsLike((prev) => !prev)}>
            {isLike ? '❤️' : '🤍'} {isLike ? true : false}
          </button>
        )}
      </div>
    </div>
  );
}