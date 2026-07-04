import React from "react";
import CardReview from "./CardReview";

const reviewsData = [
  {
    rating: 5,
    userImage: "/icons/user.svg",
    userName: "Sarah Johnson",
    comment:
      "Absolutely exceeded my expectations. The quality is excellent, delivery was quick, and the whole experience was seamless. Highly recommended!",
  },
  {
    rating: 5,
    userImage: "/icons/user.svg",
    userName: "Michael Chen",
    comment:
      "I've tried similar products before, but this one stands out. Great attention to detail and fantastic customer service.",
  },
  {
    rating: 5,
    userImage: "/icons/user.svg",
    userName: "Emily Davis",
    comment:
      "Everything was exactly as described. Easy to use, beautifully designed, and worth every penny. I would definitely purchase again.",
  },
  {
    rating: 5,
    userImage: "/icons/user.svg",
    userName: "James Wilson",
    comment:
      "A five-star experience from start to finish. The team was responsive, the product is outstanding, and I couldn't be happier with my purchase.",
  },
];

function ReviewsList() {
  return reviewsData.map((item) => (
    <CardReview
      rating={item.rating}
      userImage={item.userImage}
      userName={item.userName}
      comment={item.comment}
    />
  ));
}

function Reviews() {
  return (
    <section className="reviews">
      <div className="reviews-content">
        <h2 className="reviews-title">Testimonials</h2>
        <div className="reviews-cards">
          <ReviewsList />
        </div>
      </div>
    </section>
  );
}

export default Reviews;
