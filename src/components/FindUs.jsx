import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function FindUs() {
  return (
    <div>
      <h2 className="font-bold text-lg my-5">Find Us On</h2>
      <div className="join join-vertical w-full">
        <a href="https://facebook.com" className="btn join-item justify-start p-4 hover:bg-blue-50 transition-colors">
          <FaFacebook className="text-blue-600 text-lg" /> Facebook
        </a>
        <a href="https://twitter.com" className="btn join-item justify-start p-4 hover:bg-blue-50 transition-colors">
          <FaTwitter className="text-blue-400 text-lg" /> Twitter
        </a>
        <a href="https://instagram.com" className="btn join-item justify-start p-4 hover:bg-pink-50 transition-colors">
          <FaInstagram className="text-pink-500 text-lg" /> Instagram
        </a>
      </div>
    </div>
  );
}
