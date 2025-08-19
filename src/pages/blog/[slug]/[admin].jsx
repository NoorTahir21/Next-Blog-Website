import React, { useEffect } from "react";
import {useRouter} from "next/router";
import Link from "next/link";
const SingleBlog = () => {
    const router = useRouter();
    const {admin,slug} = router.query;
    const goBack=()=>{
        router.back();
    }
    const goHome=()=>{
        console.log("Im doing something before going home");
        router.push("/");
    }
    useEffect(()=>{
        if(!localStorage.getItem("token")){

            router.push("/login");
        }
    },[])
    return (<>
    <div>this is a page for {slug} created by {admin}</div>
    <button onClick={goBack}>go back</button>
    <button onClick={goHome}>go Home</button>
    <Link href={`/`}>Go to blog</Link>
    </>
);
};

export default SingleBlog;
