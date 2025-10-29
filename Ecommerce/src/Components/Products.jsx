import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/ProductSlice";
import { Addcart } from "../redux/ProductSlice";
const Products = () => {
  const dispatch = useDispatch();
  const ProductData = useSelector((state) => state.product.allproduct);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

 function HandleAddCart(id){
    dispatch(Addcart(id))
  } 
  return (
    <div>
      <div className="Product-Container">
        {ProductData.map((value) => (
          <div className="Product-card" key={value.id}>
            <div>
              <img src={value.image} alt="" />
            </div>
            <div className="Product-details">
              <h2>{value.title}</h2>
              <h3>{value.price}</h3>
            </div>
            <button onClick={() => HandleAddCart(value.id)}>Add To Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
