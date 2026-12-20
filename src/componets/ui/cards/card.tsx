import '../css/card.css';


export interface CardProps{
    id?: number;
    title?: string;
    bio?:string;
    imageUrl?: string;
}

export function Card({title, bio, imageUrl} : CardProps){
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
      </div>
    </div>
  );
}