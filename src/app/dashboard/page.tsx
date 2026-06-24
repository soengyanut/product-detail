import { Suspense } from "react";
import ProductPage from "../product/page";

export default async function  Dashboard(){
    return(
        <>
        <h1>Product List</h1>
        <Suspense fallback={
            <p className="text-3xl text-center grid place-content-center h-screeen text-red-500
            ">Loading</p>
        }>
            <ProductPage/>
        </Suspense>
    
        </>
    );

}