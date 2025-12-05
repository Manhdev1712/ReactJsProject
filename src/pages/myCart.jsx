import { useEffect, useState } from "react";
import { DataController } from "wini-web-components";
import ConfigApi from "../config/configApi";
const imgUrlId=ConfigApi.imgUrlId;
const MyCart = () => {
  const [myCart, setMyCart] = useState([]);

  useEffect(() => {
    const controller = new DataController("Cart");
    controller
      .aggregateList({ page: 1, size: 20, searchRaw: "*" })
      .then((data) => {
        console.log("Cart data", data);
        if (Array.isArray(data.data)) {
          setMyCart(data.data);
        }
      })
      .catch((err) => console.error("Error fetching cart:", err));
  }, []);

  return (
    <div className="row">
        {myCart.map((myCart)=>(
            <div className="row" key={myCart.Id} style={{gap:'20px'}}>
                <img src={imgUrlId+myCart.img} />
                <div className="row"></div>
            </div>
        ))}
    </div>
  );
};

export default MyCart;
