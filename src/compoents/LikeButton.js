
import React, { useState } from 'react';
import './LikeButton.css';


function LikeButton() {
  const [likeCount, setLikeCount] = useState(0);

  const handleLike = () => {
    setLikeCount(likeCount + 1);
  };

  return (
    <div className="like-section">
      <p>Do you like cricket?</p>
      <button onClick={handleLike}>
        Like
      </button>
      <div style={{ marginTop: '0.5rem', fontWeight: 500 }}>
        Likes: {likeCount}
      </div>
    </div>
  );
}

export default LikeButton;
