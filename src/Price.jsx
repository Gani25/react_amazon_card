import "./Price.css";
export default function Price({ oldPrice, newPrice }) {
  return (
    <div className="Price">
      <span className="old">{oldPrice}</span>
      &emsp;
      <span className="new">{newPrice}</span>
    </div>
  );
}
