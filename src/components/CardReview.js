import React from "react";

function CardReview({ rating, userImage, userName, comment }) {
  const stars = Array.from({ length: 5 }, (_, index) => (
    <span key={index} className={index < rating ? "star filled" : "star"}>
      ★
    </span>
  ));

  return (
    <article className="card-review">
      <div className="card-review-rating">{stars}</div>
      <div className="card-review-user">
        <img
          className="card-review-avatar"
          src={userImage}
          alt={userName ? `${userName} avatar` : "Reviewer avatar"}
        />
        <span>{userName}</span>
      </div>
      <span className="card-review-comment">{comment}</span>
    </article>
  );
}

export default CardReview;
