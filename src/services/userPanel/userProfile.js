// import { useQuery } from "react-query";
// import { http } from "../interceptor";

// export const GetUserProfile = () => {
//   return useQuery({
//     queryKey: ["userProfile"],
//     queryFn: async () => {
//       const response = await http.get("/ENDPOINT");
//       return response.data;
//     },
//   });
// };


import { useQuery } from "@tanstack/react-query";
import { http } from "../interceptor";

export const GetUserProfile = () => {
  return useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const response = await http.get("/SharePanel/GetProfileInfo");
      return response.data;
    },
  });
};