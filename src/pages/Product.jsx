import React from "react";
import { useQuery } from "@tanstack/react-query";

// you fetch function
const handleProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  if (response.ok) return "network issues";
  return response.json();
};
console.log(handleProducts());
const Product = () => {
  const {data, isLoading, isError, error} = useQuery({
    queryKey: ["product"],
    queryFn: handleProducts,
  });

  return <div></div>;
};

export default Product;
