import { use } from "react";
import Card from "./Card";
import { useParams } from "react-router";

const Categories = () => {
  const id = useParams().id;
  return (
    <div className="container flex">
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
    </div>
  );
};

export default Categories;
