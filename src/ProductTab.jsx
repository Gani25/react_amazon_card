import Product from "./Product";

import Title from "./Title";

import "./ProductTab.css";

export default function ProductTab() {
  return (
    <>
      <Title />
      <div className="ProductTab">
        <Product
          title={"Logitech MX Master"}
          features={["8000 DPI", "5 Programmable Buttons"]}
          oldPrice={"12,495"}
          newPrice={"8,999"}
        />
        <Product
          title={"Apple Pencil (2nd Gen)"}
          features={["Intuitive Touch Surface", "Designed for iPad Pro"]}
          oldPrice={"11,900"}
          newPrice={"9,199"}
        />
        <Product
          title={"Zebronics "}
          features={["Designed for iPad Pro", "Intuitive Touch Surface"]}
          oldPrice={"1,599"}
          newPrice={"899"}
        />
        <Product
          title={"Petronincs Toad"}
          features={["Wireless Mouse 2.4GHz", "Optical Orientation"]}
          oldPrice={"599"}
          newPrice={"278"}
        />
      </div>
    </>
  );
}
