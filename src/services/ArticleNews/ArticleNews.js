import { useQuery } from "react-query";
import { http } from "../interceptor";



// export const GetArticleList = (params) => {

            
//   return useQuery({
//     queryKey:"getNewsList",
//     queryFn: async () => {
//       // const response = await axios.get(
//       //   "http://87.107.2.216:3001/News",
//       // );
//       console.log("params in GetArticleList ==>", params)
//       const response = await http.get("/News", {
//         params: params,
//       });
//       console.log("response ==>", response);
//       return response.data;

//     },
//     refetchOnMount:true
//   });
// };

export const GetArticleList = (params) => {
  return useQuery({
    queryKey: ["getNewsList", params],
    queryFn: async () => {
      const response = await http.get("/News", { params });
      return response.data;
    },
    keepPreviousData: true,
  });
};

