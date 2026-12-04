// import {Pagination} from "@heroui/react";
// import {useState} from "react";

// export function PaginationBasic() {
//   const [page, setPage] = useState(1);
//   const totalPages = 3;

//   return (
//     <Pagination className="justify-center">
//       <Pagination.Content>
//         <Pagination.Item>
//           <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
//             <Pagination.PreviousIcon />
//             <span>Previous</span>
//           </Pagination.Previous>
//         </Pagination.Item>

        
//         {Array.from({length: totalPages}, (_, i) => i + 1).map((p) => (
//           <Pagination.Item key={p}>
//             <Pagination.Link isActive={p === page} onPress={() => setPage(p)}>
//               {p}
//             </Pagination.Link>
//           </Pagination.Item>
//         ))}
//         <Pagination.Item>
//           <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
//             <span>Next</span>
//             <Pagination.NextIcon />
//           </Pagination.Next>
//         </Pagination.Item>
//       </Pagination.Content>
//     </Pagination>
//   );
// }
// export default PaginationBasic
import { Pagination } from "@heroui/react";
import { useDispatch, useSelector } from "react-redux";
import { setPageNumber } from "../../redux/reducer/article.reducer";

export default function PaginationBasic() {
  const dispatch = useDispatch();
  const { params, totalCount } = useSelector((state) => state.article);

  const page = Number(params.PageNumber);
  const totalPages = Math.ceil(totalCount / Number(params.RowsOfPage)) || 1;

  const goTo = (p) => {
    if (p < 1 || p > totalPages) return;
    dispatch(setPageNumber(p));
  };

  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <Pagination className="justify-center">
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous
            isDisabled={page === 1}
            onPress={() => goTo(page - 1)}
          >
            <Pagination.PreviousIcon />
            <span>Previous</span>
          </Pagination.Previous>
        </Pagination.Item>

        {pages.map((p) => (
          <Pagination.Item key={p}>
            <Pagination.Link isActive={p === page} onPress={() => goTo(p)}>
              {p}
            </Pagination.Link>
          </Pagination.Item>
        ))}

        <Pagination.Item>
          <Pagination.Next
            isDisabled={page === totalPages}
            onPress={() => goTo(page + 1)}
          >
            <span>Next</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}