import { useQuery } from "react-query";
import { http } from "../interceptor";



export const useGetListNewsCategory = (params,) => {
  return useQuery({
    queryKey: ["getNewsList", params],
    queryFn: async () => {
      const response = await http.get("/News/GetListNewsCategory", { params });
      return response.data;

    },
    keepPreviousData: true,
    
  });
};
