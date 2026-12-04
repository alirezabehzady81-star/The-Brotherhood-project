
// import { FaRegCommentDots } from "react-icons/fa6";
// import { Button } from "@heroui/react";
// import CommentItem from "./CommentItem";

// const comments = [
//   {
//     id: 1,
//     name: "کاربر",
//     email: "ali@gmail.com",
//     ring: "ring-[#E4E4E4]",
//   },
//   {
//     id: 2,
//     name: "دانشجو",
//     email: "khalilpour4271",
//     ring: "ring-[#FFBD59]",
//   },
// ];

// export const Comment = () => {
//   return (
//     <div className="w-full flex flex-col">
//       <div className="mb-4">
//         <h2 className="text-[#005351] text-xl md:text-2xl mr-1.5 text-right font-bold">
//           نظرات
//         </h2>
//       </div>

//       <section className="w-full p-4 md:p-5 bg-white flex flex-col space-y-4">
//         <div dir="ltr" className="flex flex-wrap gap-3">
//           <Button
//             dir="rtl"
//             className="rounded-md flex flex-wrap gap-1 items-center p-2 bg-[#00E2DC]"
//           >
//             <FaRegCommentDots />
//             ارسال دیدگاه جدید
//           </Button>
//         </div>

//         {comments.map((item) => (
//           <div key={item.id} className="w-full flex flex-col bg-[#F9F9F9] pb-2">
//             <CommentItem
//               name={item.name}
//               email={item.email}
//               date="۱۴۰۳/۰۱/۲۵"
//               likes={25}
//               dislikes={6}
//               size={18}
//               ring={item.ring}
//             />

//             <div className="w-full flex flex-col text-right px-4 md:pr-5 md:pl-0">
//               <p className="font-normal text-sm text-[#333333]">سلام</p>
//               <p className="font-normal text-sm text-[#333333]">
//                 من خيلي دوست دارم اين دوره رو بخرم ولي قيمتش خيلي بالاست، چه زماني دوباره اين دوره تخفيف ميخوره؟
//               </p>
//             </div>

//             {/* Reply */}
//             <div className="mx-3 md:mx-4 mt-2.5 mb-4 pb-3 border-r-[#01CEC9] border-r-4 bg-[#ECECEC] rounded-[10px]">
//               <CommentItem
//                 name="مهدی اصغری"
//                 email="مدرس"
//                 date="۱۴۰۳/۰۱/۲۵"
//                 likes={25}
//                 dislikes={6}
//                 size={16}
//                 avatar="/src/img/46a19889d0e121c8cd9cae8a5a9b2ba925f1d4c1.jpg"
//               />
//               <div className="text-right flex flex-col px-4 md:pr-5 md:pl-0">
//                 <p className="text-xs font-normal text-[#333333]">سلام عزیز.</p>
//                 <p className="text-xs font-normal text-[#333333]">
//                   حدودا 9 روز دیگه (1 اردیبهشت) برای این دوره تخفیف خواهیم داشت.
//                 </p>
//                 <p className="text-xs font-normal text-[#333333]">
//                   برای مطلع شدن از تخفیف‌ها و جشنواره‌ها لطفا خود سایت و سوشال های سبزلرن رو دنبال کنین 👌❤️
//                 </p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </section>
//     </div>
//   );
// };

// export default Comment;
import { FaRegCommentDots } from "react-icons/fa6";
import { Button } from "@heroui/react";
import CommentItem from "./CommentItem";

const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString("fa-IR") : "";

export const Comment = ({ comments = [] }) => {
  const mainComments = comments.filter((c) => !c.parentId);
  const getReplies = (id) => comments.filter((c) => c.parentId === id);

  return (
    <div className="w-full flex flex-col">
      <div className="mb-4">
        <h2 className="text-[#005351] text-xl md:text-2xl mr-1.5 text-right font-bold">
          نظرات ({comments.length})
        </h2>
      </div>

      <section className="w-full p-4 md:p-5 bg-white flex flex-col space-y-4">
        <div dir="ltr" className="flex flex-wrap gap-3">
          <Button
            dir="rtl"
            className="rounded-md flex flex-wrap gap-1 items-center p-2 bg-[#00E2DC]"
          >
            <FaRegCommentDots />
            ارسال دیدگاه جدید
          </Button>
        </div>

        {mainComments.map((item) => (
          <div key={item.id} className="w-full flex flex-col bg-[#F9F9F9] pb-2">
            <CommentItem
              name={item.autor ?? item.userFullName ?? "کاربر"}
              email=""
              date={formatDate(item.inserDate ?? item.insertDate)}
              likes={item.likeCount ?? 0}
              dislikes={item.dissLikeCount ?? 0}
              size={18}
              ring="ring-[#E4E4E4]"
            />

            <div className="w-full flex flex-col text-right px-4 md:pr-5 md:pl-0">
              <p className="font-bold text-sm text-[#333333]">{item.title}</p>
              <p className="font-normal text-sm text-[#333333]">{item.describe}</p>
            </div>

            {getReplies(item.id).map((reply) => (
              <div
                key={reply.id}
                className="mx-3 md:mx-4 mt-2.5 mb-4 pb-3 border-r-[#01CEC9] border-r-4 bg-[#ECECEC] rounded-[10px]"
              >
                <CommentItem
                  name={reply.autor ?? reply.userFullName ?? "کاربر"}
                  email=""
                  date={formatDate(reply.inserDate ?? reply.insertDate)}
                  likes={reply.likeCount ?? 0}
                  dislikes={reply.dissLikeCount ?? 0}
                  size={16}
                />
                <div className="text-right flex flex-col px-4 md:pr-5 md:pl-0">
                  <p className="text-xs font-bold text-[#333333]">{reply.title}</p>
                  <p className="text-xs font-normal text-[#333333]">{reply.describe}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
};

export default Comment;