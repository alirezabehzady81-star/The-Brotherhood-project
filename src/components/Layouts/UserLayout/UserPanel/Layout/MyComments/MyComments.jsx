import React from "react";
import { useQuery } from "@tanstack/react-query";
import UserTable from "../../../../../common/UserTable/UserTable";
import { http } from "../../../../../../services/interceptor";

const columns = [
    "کد دیدگاه",
    "دیدگاه در",
    "دسته‌بندی",
    "وضعیت",
    "زمان",
    "",
    "",
];

const gridColumns = "grid-cols-[70px_2fr_1fr_1fr_1fr_35px_35px]";

const MyComments = () => {
    const {
        data: commentsResponse,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["myComments"],
        queryFn: async () => {
            const [courses, news] = await Promise.all([
                http.get("/SharePanel/GetMyCoursesComments"),
                http.get("/SharePanel/GetMyNewsComments"),
            ]);

            console.log("MY COURSE COMMENTS:", courses.data);
            console.log("MY NEWS COMMENTS:", news.data);

            return {
                courses: courses.data,
                news: news.data,
            };
        },
    });

    if (isLoading) {
        return (
            <div className="w-full py-10 text-center text-sm sm:text-base">
                در حال دریافت دیدگاه‌ها...
            </div>
        );
    }

    if (isError) {
        console.error("GET MY COMMENTS ERROR:", error);

        return (
            <div className="w-full py-10 text-center text-red-500 text-sm sm:text-base">
                دریافت دیدگاه‌ها با خطا مواجه شد.
            </div>
        );
    }

    const extractList = (response) => {
        const result = response?.data ?? response?.result ?? response;

        if (Array.isArray(result)) return result;

        return result?.list ?? result?.items ?? result?.data ?? [];
    };

    const courseComments = extractList(commentsResponse?.courses);
    const newsComments = extractList(commentsResponse?.news);

    const allComments = [
        ...courseComments.map((item) => ({
            ...item,
            commentCategory: "دوره",
        })),
        ...newsComments.map((item) => ({
            ...item,
            commentCategory: "خبر",
        })),
    ];

    const data = allComments.map((item, index) => ({
        id: item.id ?? item.commentId ?? index + 1,
        values: [
            `#${item.id ?? item.commentId ?? index + 1}`,
            item.courseTitle ??
                item.newsTitle ??
                item.title ??
                item.parentTitle ??
                "-",
            item.commentCategory,
            item.statusName ?? item.status ?? "-",
            item.creationDate ??
                item.insertDate ??
                item.date ??
                "-",
        ],
    }));

    if (data.length === 0) {
        return (
            <div className="w-full py-10 text-center text-sm sm:text-base">
                دیدگاهی برای نمایش وجود ندارد.
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 max-w-full">
            <div className="w-full overflow-x-auto">
                <div className="min-w-[650px]">
                    <UserTable
                        columns={columns}
                        data={data}
                        gridColumns={gridColumns}
                        actionType="show"
                    />
                </div>
            </div>
        </div>
    );
};

export default MyComments;
