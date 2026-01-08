import React from 'react'
import Button from './button'
import Logo from './logo'
import Input from './Input'
import authService from '../appwrite/auth'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useCallback } from 'react'
import RTE from './RTE'
import service from '../appwrite/config'

function PostForm({post}) {
    cosnt {register,handleSubmit,watch,setValue,control,getValues} = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state)=>state.auth.userData)

    const submit = async (data) =>{
        if(post){
            //update case
            //data contains content like title,image
            //If the user uploaded a new image, upload it to Appwrite and get the file object.
            const file = data.image[0] ? await service.uploadFile(data.image[0]) : null;
            if (file) {
                service.deleteFile(post.featuredImage);
            }
            const dbPost = await service.updatePost(post.$id{
                ...data,
                //If a new file exists → use new file’s $id
                featuredImage: file? file.$id : undefined,
            });
            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);
            }else{
                //Always upload the image (since it’s a new post).
                const file = await service.uploadFile(data.image[0]);

                //Add the uploaded file’s $id to data.featuredImage.
                if(file){
                    const fileId = file.$id;
                    data.featuredImage = fileId;
                    const dbPost = await service.createPost({ ...data, userId: userData.$id });
                    
                    if(dbPost){
                        navigate(`/post/${dbPost.$id}`);
                    }
                }
            }
        }
    };
    ///Wrapping with useCallback(..., []) makes React reuse the same function unless dependencies change.
    const slugTransform = useCallback((value)=>{
        if(value && typeof value ==="string")
            return value
        .trim()
        .toLowercase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-");

        return "";
    },[]);
    React.useEffect(()=>{
        const subscription = watch((value,{name})=>{
            if(slug==="title"){
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () =>{
            //optimises memory management
            subscription.unsubscribe()
        }
    },[watch,slugTransform,setValue])
  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    );
}