import { useQuery } from "react-query";
import { http } from "../interceptor";

export const GetArticleDetail = (id) => {
  return useQuery({
    queryKey: ["articleDetail", id],
    queryFn: async () => {
      const response = await http.get("/News/" + id);
      return response.data;
    },
    enabled: !!id,
  });
};