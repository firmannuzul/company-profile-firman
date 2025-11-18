"use client";

import { axiosInstance } from "@/lib/axios";
import { Blog } from "@/types/blog";
import { useQuery } from "@tanstack/react-query";
import BlogCard from "./BlogCard";

const BlogList = () => {
  // const [blogs, setBlogs] = useState<Blog[]>([]);
  // const [isLoading, setIsLoading] = useState<boolean>(true);

  // const getBlogs = async () => {
  //   try {
  //     const result = await axios.get(
  //       "https://concisemist-us.backendless.app/api/data/mastercardblog?sortBy=%60created%60%20desc",
  //     );
  //     setBlogs(result.data);
  //   } catch (error) {
  //     console.log(error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   getBlogs();
  // }, []);

  const { data: blogs, isPending } = useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const users = await axiosInstance.get<Blog[]>(
        "/api/data/mastercardblog?sortBy=%60created%60%20desc",
      );
      return users.data;
    },
  });

  return (
    <div className="container mx-auto grid md:grid-cols-3 gap-8 p-4">
      {isPending && (
        <div className="col-span-3 my-16 text-center">
          <p className="text-2xl font-bold">Loading...</p>
        </div>
      )}
      {blogs?.map((blog) => {
        return <BlogCard key={blog.objectId} blog={blog} />;
      })}
    </div>
  );
};

export default BlogList;
