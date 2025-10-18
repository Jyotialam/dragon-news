import React from "react";
import fbImg from "../../assets/fb.png"
import twitterImg from "../../assets/twitter.png"
import instagramImg from "../../assets/instagram.png"

const FindUs = () => {
  return (
    <div>
      <h2 className="font-bold mb-5">Find Us on</h2>
      <div>
        <div className="join join-vertical w-full">
          <button className="btn bg-base-100 justify-start join-item text-accent">
            {/* <span className="p-2 rounded-full bg-base-200 flex items-center">
              <FaFacebookF color="blue" />
            </span> */}
            <span className="py-2 px-3 rounded-full bg-base-200 flex items-center">
            <img src={fbImg} alt="" />
            </span>
            FaceBook
          </button>
          <button className="btn bg-base-100 justify-start join-item text-accent">
            {/* <span className="p-2 rounded-full bg-base-200 flex items-center">
              <IoLogoTwitter color="blue" />
            </span> */}
            <span className=" p-2 rounded-full bg-base-200 flex items-center">
            <img src={twitterImg} alt="" />
            </span>
            Twitter
          </button>
          <button className="btn bg-base-100 justify-start join-item text-accent">
            {/* <span className="p-2 rounded-full bg-base-200 flex items-center">
              <SiInstagram color="red" />
            </span> */}
            <span className="p-2 rounded-full bg-base-200 flex items-center">
            <img src={instagramImg} alt="" />
            </span>
            Instagram
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
