// src/pages/notfound/NotFound.jsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Parallax from "parallax-js"; // npm install parallax-js
import "./not.css";

export default function NotFound() {
  useEffect(() => {
    const scene = document.getElementById("scene");
    if (scene) {
      const parallax = new Parallax(scene, {
        relativeInput: true,
        hoverOnly: true,
      });
      return () => parallax.destroy();
    }
  }, []);

  return (
    <div className="notfound-full">
      {/* Floating Social Buttons */}
      <div className="about-social">
        <a href="https://t.me/saxifa" target="_blank" rel="noreferrer" className="bg_links social telegram">
          <span className="icon"></span>
        </a>
        <a href="https://instagram.com/saxifa" target="_blank" rel="noreferrer" className="bg_links social instagram">
          <span className="icon"></span>
        </a>
        <a href="https://youtube.com/saxifa" target="_blank" rel="noreferrer" className="bg_links social youtube">
          <span className="icon"></span>
        </a>
        <div className="bg_links logo"></div>
      </div>

      {/* Main 404 Scene */}
      <section className="wrapper">
        <div className="container">
          <div id="scene" className="scene">
            <div className="circle" data-depth="0.8"></div>

            <div className="one" data-depth="0.9">
              <div className="content">
                <span className="piece"></span>
                <span className="piece"></span>
                <span className="piece"></span>
              </div>
            </div>

            <div className="two" data-depth="0.60">
              <div className="content">
                <span className="piece"></span>
                <span className="piece"></span>
                <span className="piece"></span>
              </div>
            </div>

            <div className="three" data-depth="0.40">
              <div className="content">
                <span className="piece"></span>
                <span className="piece"></span>
                <span className="piece"></span>
              </div>
            </div>

            <p className="p404" data-depth="0.50">404</p>
            <p className="p404 shadow" data-depth="0.10">404</p>
          </div>

          <div className="text">
            <article>
              <p>
                Afsus! Bu sahifa yo‘qoldi yoki hech qachon bo‘lmagan.<br />
                Lekin kitoblar hali ham sizni kutmoqda!
              </p>
              <Link to="/" className="home-btn">
                Bosh sahifaga qaytish
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}