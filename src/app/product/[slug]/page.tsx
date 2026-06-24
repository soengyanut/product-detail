import notFound from "./not-found";

export default async function DetailProduct({ params }: { params: Promise<{ slug: string }>; }) {
    const { slug } = await params;
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
    const singelProduct= await fetch(`${BASE_URL}/api/v1/products/${slug}`);
    if(!singelProduct.ok){
        notFound();
    }

    const product = await singelProduct.json();
    return (
        <div>
            <img src={product.image} />
            <h1>{product.title}</h1>
            <p>{product.description}</p>
        </div>
    )
}



