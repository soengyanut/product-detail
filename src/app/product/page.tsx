
// import ProductCardComponent from "@/components/product/ProductCardComponent";
import { type Product } from "@/lib/product";


export default async function ProductPage() {

  const res = await fetch(
    "https://api.escuelajs.co/api/v1/products",
    {
      cache: "no-store"
    }
  );
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const products: Product[] = await res.json();
  // return (
  //   <div className="
  //     grid 
  //     grid-cols-1 
  //     md:grid-cols-4 
  //     gap-6 
  //     p-6
  //   ">

  //     {products.map((product) => (
  //       // <ProductCardComponent
  //       //   key={product.id}
  //       //   id={product.id}
  //       //   title={product.title}
  //       //   price={product.price}
  //       // />
  //       <h1>{product.title}</h1>
  //     ))}

  //   </div>
  // );


  return(<>
      {products.map(p => (
        <h1>{p.title}</h1>
      ))}
  
  </>)
}