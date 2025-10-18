import React from "react";
import Marquee from "react-fast-marquee";

const LatestNews = () => {
  return (
    <div className="flex items-center gap-5 bg-base-200 p-3">
      <p className="text-base-100 px-3 py-2 bg-secondary">Latest</p>
      <Marquee className="flex gap-5 cursor-pointer" speed={60} pauseOnHover>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
        <p className="font-bold">
          earum dignissimos voluptas officiis nulla esse dolores enim qui,
          iusto, quas et, ad voluptates.
        </p>
        <p className="font-bold">
          earum dignissimos voluptas officiis nulla esse dolores enim qui,
          iusto, quas et, ad voluptates.
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;
