import React, { useState, useEffect } from 'react';
import { MessageSquare, Star } from 'lucide-react';
import UserAvatar from '../../common/UserAvatar/UserAvatar';
import './DoctorDirectoryCard.css';

export default function DoctorDirectoryCard({ doctor, onConnect }) {
  const doctorKey = doctor.email || doctor.id || doctor.name;
  
  // Load doctor ratings from storage
  const [ratingData, setRatingData] = useState(() => {
    try {
      const saved = localStorage.getItem(`paramarsh_ratings_${doctorKey}`);
      if (saved) return JSON.parse(saved);
      return {
        average: doctor.rating || 0,
        count: doctor.ratingCount || 0,
        userRating: null
      };
    } catch {
      return { average: 0, count: 0, userRating: null };
    }
  });

  const [hoverRating, setHoverRating] = useState(0);
  const [ratedSuccess, setRatedSuccess] = useState(false);

  const handleRate = (starIndex) => {
    const newRating = starIndex;
    const currentCount = ratingData.userRating ? ratingData.count : ratingData.count + 1;
    const currentTotal = ratingData.average * ratingData.count;
    const newTotal = ratingData.userRating 
      ? currentTotal - ratingData.userRating + newRating 
      : currentTotal + newRating;
    const newAvg = Number((newTotal / currentCount).toFixed(1));

    const updated = {
      average: newAvg,
      count: currentCount,
      userRating: newRating
    };

    setRatingData(updated);
    localStorage.setItem(`paramarsh_ratings_${doctorKey}`, JSON.stringify(updated));

    setRatedSuccess(true);
    setTimeout(() => setRatedSuccess(false), 2500);
  };

  return (
    <div className="doctor-card">
      <div className="doctor-card-top">
        <div className="doctor-card-avatar">
          <UserAvatar size={44} />
        </div>
        <div className="doctor-card-details">
          <h3 className="doctor-card-name">{doctor.name}</h3>
          <p className="doctor-card-spec">{doctor.specialization || 'General Physician'}</p>
          <span className="doctor-card-status">● {doctor.status || 'Available'}</span>
        </div>
      </div>

      {/* Star Rating Section */}
      <div className="doctor-rating-section">
        <div className="rating-summary">
          <Star size={16} className="rating-star-icon filled" />
          <span className="rating-score">
            {ratingData.count > 0 ? ratingData.average : 'New'}
          </span>
          <span className="rating-count">
            {ratingData.count > 0 ? `(${ratingData.count} review${ratingData.count > 1 ? 's' : ''})` : ''}
          </span>
        </div>

        {ratedSuccess ? (
          <span className="rating-toast">✓ Rated {ratingData.userRating}★!</span>
        ) : (
          <div className="rating-interactive-stars" title="Click a star to submit your rating">
            {[1, 2, 3, 4, 5].map((star) => {
              const isFilled = (hoverRating || ratingData.userRating || Math.round(ratingData.average)) >= star;
              return (
                <button
                  key={star}
                  type="button"
                  className="rating-star-btn"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => handleRate(star)}
                  aria-label={`Rate ${star} star`}
                >
                  <Star size={14} className={`rating-star-icon ${isFilled ? 'filled' : ''}`} />
                </button>
              );
            })}
          </div>
        )}
      </div>

      <button
        type="button"
        className="connect-action-btn"
        onClick={() => onConnect(doctor)}
      >
        <MessageSquare size={16} /> Connect & Chat
      </button>
    </div>
  );
}
