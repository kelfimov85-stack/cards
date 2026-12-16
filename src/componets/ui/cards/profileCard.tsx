import '../css/card.css';
import avatar from '../../../assets/avatar.webp'

interface ProfileCardProps {
  name?: string;
  bio?: string;
  imageUrl?: string;
}

export function ProfileCard({ name = 'Роман', bio = 'Практика по React, создание "карточек"', imageUrl = avatar,}: ProfileCardProps) {
  return (
    <div className="profile-card">
      <div className="profile-card__image-wrapper">
        <img
          src={imageUrl}
          alt={name}
          className="profile-card__image"
        />
      </div>
      <div className="profile-card__content">
        <h2 className="profile-card__title">{name}</h2>
        <p className="profile-card__bio">{bio}</p>
      </div>
    </div>
  );
}
