"user server"

export async function createPost(prevState: any, formData: any) {
    const name = formData.get("name");
    const res= await fetch("http://api.vercel.app/posts", {
        method: "POST",
        body: JSON.stringify({name}),
    });

    if(!res.ok){
        return{
            message: "Failed to create post",
        }
    }
}