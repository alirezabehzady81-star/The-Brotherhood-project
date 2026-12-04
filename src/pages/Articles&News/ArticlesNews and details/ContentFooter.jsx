// import { FiFileText, FiThumbsUp, FiThumbsDown, FiShare2 } from "react-icons/fi";
// import { FaStar, FaRegStar } from "react-icons/fa";

// const RATING = 4;
// const TOTAL_STARS = 5;

// function ContentFooter() {
//   return (
//     <div dir="rtl" className="w-full space-y-3">
//       <div className="flex items-center justify-between rounded border border-sky-400 bg-white px-4 py-3 text-sm text-gray-700">
//         <span>بارگیری محتوا</span>
//         <div className="flex items-center gap-2 text-gray-500">
//           <span>فایل ها</span>
//           <FiFileText className="size-6" />
//         </div>
//       </div>


//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-lg bg-white px-4 py-3 shadow-sm">

//         <div className="flex items-center gap-2 text-sm text-gray-600">
//           <span>امتیاز ۳۵ نفر</span>
//           <div className="flex gap-0.5 text-yellow-400">
//             {Array.from({ length: TOTAL_STARS }).map((_, i) =>
//               i < RATING ? <FaStar key={i} /> : <FaRegStar key={i} />,
//             )}
//           </div>
//         </div>

//         <div className="flex items-center gap-4 text-xs text-gray-500">
//           <button
//             type="button"
//             className="flex items-center gap-1 hover:text-orange-500"
//           >
//             <FiThumbsDown className="size-4" />
//             <span>۱</span>
//           </button>
//           <button
//             type="button"
//             className="flex items-center gap-1 hover:text-orange-500"
//           >
//             <FiThumbsUp className="size-4" />
//             <span>۲۵</span>
//           </button>
//           <button
//             type="button"
//             className="flex items-center gap-1 hover:text-teal-600"
//           >
//             <FiShare2 className="size-4" />
//             اشتراک گذاری
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ContentFooter;
import { FiFileText, FiThumbsUp, FiThumbsDown, FiShare2 } from "react-icons/fi";
import { FaStar, FaRegStar } from "react-icons/fa";

const TOTAL_STARS = 5;

function ContentFooter({ rating = 0, rateCount = 0, likeCount = 0, dislikeCount = 0 }) {
  const roundedRating = Math.round(rating);

  return (
    <div dir="rtl" className="w-full space-y-3">
      <div className="flex items-center justify-between rounded border border-sky-400 bg-white px-4 py-3 text-sm text-gray-700">
        <span>بارگیری محتوا</span>
        <div className="flex items-center gap-2 text-gray-500">
          <span>فایل ها</span>
          <FiFileText className="size-6" />
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-lg bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>امتیاز {rateCount} نفر</span>
          <div className="flex gap-0.5 text-yellow-400">
            {Array.from({ length: TOTAL_STARS }).map((_, i) =>
              i < roundedRating ? <FaStar key={i} /> : <FaRegStar key={i} />,
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-500">
          <button type="button" className="flex items-center gap-1 hover:text-orange-500">
            <FiThumbsDown className="size-4" />
            <span>{dislikeCount}</span>
          </button>
          <button type="button" className="flex items-center gap-1 hover:text-orange-500">
            <FiThumbsUp className="size-4" />
            <span>{likeCount}</span>
          </button>
          <button type="button" className="flex items-center gap-1 hover:text-teal-600">
            <FiShare2 className="size-4" />
            اشتراک گذاری
          </button>
        </div>
      </div>
    </div>
  );
}

export default ContentFooter;