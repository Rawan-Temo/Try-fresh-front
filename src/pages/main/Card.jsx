import React from "react";
import { Link, useNavigate } from "react-router";

const Card = () => {
  const navigate = useNavigate();
  return (
    <>
      <div onClick={() => navigate("/")} className="card" aria-label="3 / 4">
        <div className="card-background">
          <div className="item-thumb">
            <img src={require("./item.png")} alt="thumb" />
          </div>
          <div className="item-content">
            <Link href="menu.html">
              <h3>Chicken Fried Rice</h3>
            </Link>
            <h6>$100.99</h6>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
