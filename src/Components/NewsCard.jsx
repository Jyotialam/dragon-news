import React from "react";
import { BiBookmark } from "react-icons/bi";
import { FaRegEye } from "react-icons/fa";
import { GrShareOption } from "react-icons/gr";
import star from "../assets/star.png";

const NewsCard = ({ news }) => {
  const { title, author, thumbnail_url, rating, total_view, details } = news;

  return (
    <div className="card shadow-xl rounded-md">
      {/* Author & Date */}
      <div className="flex justify-between rounded-t-md items-center gap-3 p-4 bg-[#f3f3f3]">
        <div className="flex items-center gap-3 ">
          <img
            src={author?.img}
            alt="author"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold">{author?.name}</h2>
            <p className="text-xs text-gray-500">
              {new Date(author?.published_date).toDateString()}
            </p>
          </div>
        </div>
        {/* right side */}
        <div className="flex gap-2">
          <BiBookmark />
          <GrShareOption />
        </div>
      </div>
      {/* main */}
      <div className="p-6 ">
        <h3 className="text-xl mb-5 font-bold hover:text-blue-500 cursor-pointer">
          {title}
        </h3>

        {/* Thumbnail */}
        <figure>
          <img
            src={thumbnail_url}
            alt={title}
            className="w-full  object-cover rounded-md shadow-lg"
          />
        </figure>

        {/* Content */}
        <div className="py-8">
          <p className="text-sm text-accent mb-2">
            {details.slice(0, 300)}....
          </p>
          <span className="cursor-pointer border-0 text-yellow-500 font-bold bg-base-100 text-right">
            Read More
          </span>
        </div>
        {/* Footer Ratings & Views */}
        <div className="flex items-center justify-between border-t border-gray-200 pt-5 text-gray-600">
          <div className="flex items-center gap-1 font-semibold text-base">
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <span>{rating?.number}</span>
          </div>
          <div className="flex items-center gap-2">
            <FaRegEye size={18} />{" "}
            <span className="text-sm font-semibold ">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
