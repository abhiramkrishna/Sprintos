"use client";

import { mdiChevronLeft, mdiChevronRight, mdiStar } from "@mdi/js";
import Icon from "@mdi/react";
import { useRef } from "react";

type ReviewObj = {
  id: string;
  author: string;
  content: string;
  rating: number;
};

function getInitials(author: string) {
  // Return the author name as 2 initials using the first letter of the first two names
  const names = author.split(/\s+/).slice(0, 2);
  if (names.length === 1) {
    const name = names[0];
    if (name.length === 1) return name.toUpperCase();

    return `${name[0].toUpperCase()}${name[1].toUpperCase()}`;
  }

  return names.map((name) => name[0].toUpperCase()).join("");
}

const REVIEWS: ReviewObj[] = [
  {
    id: "review-1",
    author: "AK",
    content:
      "Got a t-shirt printed, very professionally done. Was customized as per request. Great job!",
    rating: 5,
  },
  {
    id: "review-2",
    author: "Philo Vincent",
    content:
      "Thank u so much For your kililam work...\nVery good people and attitude....",
    rating: 5,
  },
  {
    id: "review-3",
    author: "Shaheen Usman",
    content:
      "Had great experience.. .. Excellent perfection... With good rate... And thanks for giving more choices...🥰😀👍 …",
    rating: 5,
  },
];

export default function CustomerTestimonials() {
  const carousel = useRef<HTMLDivElement>(null);

  const slideHorizontally = (factor: number) => {
    if (!carousel.current) return;

    const position = factor * carousel.current.clientWidth;
    carousel.current?.scrollTo(position, 0);
  };

  return (
    <section className="py-10 bg-primary text-white text-center">
      <div className="w-9/10 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          Customer Reviews
        </h2>

        <div ref={carousel} className="carousel w-full mt-6">
          {REVIEWS.map((review, index) => (
            <div
              key={review.id}
              id={review.id}
              className="carousel-item w-full relative card bg-base-100 text-base-content"
            >
              <div className="w-9/10 max-w-md px-8 py-2">
                <div className="grid grid-rows-2 grid-cols-[min-content_1fr] gap-x-4">
                  <div
                    aria-hidden
                    className="avatar avatar-placeholder row-start-1 row-end-3 col-start-1 col-end-2 self-center"
                  >
                    <div className="bg-neutral text-neutral-content w-16 rounded-full">
                      <span className="text-xl">
                        {getInitials(review.author)}
                      </span>
                    </div>
                  </div>

                  <div className="row-start-1 row-end-2 col-start-2 justify-self-start self-end">
                    <span className="font-bold">{review.author}</span>
                  </div>

                  <div
                    aria-label={`Rated ${review.rating} out of 5 stars.`}
                    className="flex row-start-2 row-end-3 col-start-2 col-end-3 self-end"
                  >
                    {new Array(review.rating)
                      .fill(mdiStar)
                      .map((star, index) => (
                        <Icon
                          path={star}
                          size={1}
                          className="text-secondary"
                          key={index}
                        />
                      ))}
                  </div>
                </div>

                <p className="mt-2 italic text-left">{review.content}</p>
              </div>

              <div
                className={`absolute left-2 right-2 top-1/2 flex -translate-y-1/2 transform justify-between ${index === 0 && "justify-end"} ${index === REVIEWS.length - 1 && "justify-start"}`}
              >
                {index !== 0 && (
                  <button
                    aria-label="Previous review"
                    onClick={() => slideHorizontally(index - 1)}
                    className="h-20"
                  >
                    <Icon path={mdiChevronLeft} size={1} />
                  </button>
                )}

                {index !== REVIEWS.length - 1 && (
                  <button
                    aria-label="Next review"
                    onClick={() => slideHorizontally(index + 1)}
                    className="h-20"
                  >
                    <Icon path={mdiChevronRight} size={1} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
