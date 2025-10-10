import { Link } from "react-router";
import "./CategoryCard.css";

const CategoryCard = ({ id,image, title, rating, unit }) => {
  return (
    <>
    <Link to={`/category/${id}`} style={{ textDecoration: "none" }}>
    <div className="category-card">
      <div className="card-top">
        <img src={require("./item.png")} alt={title} className="card-img" />
        <div className="card-rating">⭐ {rating}/5</div>
      </div>
      <div className="card-info">
        <h3 className="card-title">{title}</h3>

        <div className="card-bottom flex">
          <span className="new-price">${unit.toFixed(2)}</span>

          <button className="add-btn">
            زيارة{" "}
            <span className="plus">
              <i className="fas fa-arrow-left"></i>
            </span>
          </button>
        </div>
      </div>
    </div></Link></>
  );
};

export default CategoryCard;
