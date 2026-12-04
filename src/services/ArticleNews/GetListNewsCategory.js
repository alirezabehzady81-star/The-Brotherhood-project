import { useQuery } from "react-query";
import { http } from "../interceptor";



export const useGetListNewsCategory = (params,id) => {
  return useQuery({
    queryKey: ["getNewsList", params],
    queryFn: async () => {
      const response = await http.get(`/News/${id}`, { params });
      return response.data;

    },
    keepPreviousData: true,
    
  });
};
