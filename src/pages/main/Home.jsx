import React from "react";
import { Link, useNavigate } from "react-router";
import Card from "./Card";
import CategoryCard from "./CategoryCard";
const Home = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="container flex">
        <CategoryCard />
      </div>
    </>
  );
};

export default Home;
