import { useEffect, useState } from "react";
import { Button, DataController, useNavigate } from "wini-web-components";
import ConfigApi from "../config/configApi";
const imgUrlId = ConfigApi.imgUrlId;

const BestSellingProducts = () => {
  const [Products, setProducts] = useState([]);
  const navigate=useNavigate();

  useEffect(() => {
    const controller = new DataController("Products");
    controller
      .aggregateList({ page: 1, size: 20, searchRaw: "*" })
      .then((data) => {
        console.log("Products data:", data);
        if (!data || !Array.isArray(data.data)) {
          throw new Error("Invalid data format");
        }
        setProducts(data.data.reverse());
      })
      .catch((error) => console.error("Error Products:", error));
  }, []);

   const HanderAddtoCart = (product) => {
  const controller = new DataController("Cart");
  controller
    .add({
      data: [
        {
          Id: product.Id,
          Name: product.Name,
          Img: product.Img,
          Price: product.Price,
          Origin: product.Origin,
          Stock_quantity: product.Stock_quantity,
        },
      ],
    })
    .then((data) => {
      console.log("Add to cart", data);
      navigate("/myCart");
    })
    .catch((error) => console.error("No Products:", error));
};


  return (
    <div className="row" style={{ gap: "40px" }}>
      {Products.map((product) => (
        <div className="col" key={product.Id} style={{ gap: "10px" }}>
          <img
            src={imgUrlId + product.Img}
            style={{ width: "220px", height: "220px", borderRadius: "10px" }}
            alt={product.Name}
          />
          <div className="col" style={{ gap: "10px" }}>
            <div className="col" style={{ gap: "5px" }}>
              <div className="heading-7">{product.Name}</div>
              <div className="body-3">{product.Description}</div>
              <div className="body-3">{product.Origin}</div>
            </div>
            <div className="col" style={{ gap: "5px" }}>
              <div className="heading-7">${product.Price}</div>
              <div className="heading-7">
                {product.Stock_quantity > 0 ? (
                  <span style={{ color: "green" }}>Còn hàng</span>
                ) : (
                  <span style={{ color: "red" }}>Hết hàng</span>
                )}
              </div>
            </div>
          </div>
          <Button  label="Mua ngay" style={{width:'220px'}} onClick={() => HanderAddtoCart(Products)} className="size32 button-primary button-text-3" />
        </div>
      ))}
    </div>
  );
};

export default BestSellingProducts;
