import "./Product.css";

import Price from "./Price";
export default function Product({ title, features, oldPrice, newPrice }) {
  features = features.map((feature) => <li>{feature}</li>);
  return (
    <div className="Product">
      <h4>{title}</h4>
      <ul>{features}</ul>
      <Price oldPrice={oldPrice} newPrice={newPrice} />
    </div>
  );
}
