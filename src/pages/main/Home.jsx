import { useQuery } from "@tanstack/react-query";
import CategoryCard from "./CategoryCard";
import { imageUrl } from "../../utils/axios";
import APIClient from "../../utils/ApiClient";

const apiClient = new APIClient("types");

const Home = () => {
  // Fetch categories (types)
  const { data, isLoading, isError } = useQuery({
    queryKey: ["types"],
    queryFn: () => apiClient.getAll({ limit: 100 }),
    keepPreviousData: true,
  });

  if (isLoading) return <p className="loading-text">Loading...</p>;
  if (isError) return <p className="error-text">Failed to load categories</p>;

  const types = data?.data || [];

  return (
    <div className="container flex">
      {types.map((type) => (
        <CategoryCard
          key={type?._id}
          id={type?._id}
          image={
            type?.image
              ? type?.image.startsWith("http")
                ? type?.image
                : `${imageUrl}${type?.image}`
              : null
          }
          title={type?.name}
          rating={5}
          unit={type?.itemsCount}
        />
      ))}
    </div>
  );
};

export default Home;
