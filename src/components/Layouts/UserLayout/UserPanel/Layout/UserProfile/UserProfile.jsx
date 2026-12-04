import React from "react";
import editBtn from "./../../../../../../assets/pictures/common/Edit.svg";
import userBtn from "./../../../../../../assets/pictures/common/User2.svg";
import { GetUserProfile } from "../../../../../../services/userPanel/userProfile";

const ProfileInfo = ({ title, value }) => (
    <div className="flex flex-wrap items-center gap-[4px] sm:gap-[6px] min-w-0">
        <p className="text-[13px] sm:text-[15px] lg:text-[17px] text-[rgba(171,171,171,1)]">{title} :</p>
        <p className="text-[13px] sm:text-[15px] lg:text-[17px] text-[rgba(204,110,0,1)] break-words min-w-0">{value || "--"}</p>
    </div>
);

const UserProfile = () => {
    const { data, isLoading, isError } = GetUserProfile();

    const profile = data?.data || data?.result || data || {};

    if (isLoading) {
        return (
            <div className="w-full p-5 sm:p-10 text-center text-sm sm:text-base">
                در حال دریافت اطلاعات پروفایل...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="w-full p-5 sm:p-10 text-center text-red-500 text-sm sm:text-base">
                دریافت اطلاعات پروفایل با خطا مواجه شد.
            </div>
        );
    }

    return (
        <div className="relative flex flex-col w-full min-w-0 p-4 sm:p-6 lg:p-[40px] bg-[rgba(246,255,255,1)] rounded-[10px] shadow-[0px_1px_3px_rgba(0,0,0,0.25)]">

            {/* Header Icon */}
            <div className="absolute right-4 sm:right-[42px] top-[-20px] sm:top-[-25px] w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] rounded-[10px] bg-[rgba(247,247,247,1)] flex items-center justify-center">
                <img src={userBtn} alt="user" className="w-[22px] h-[22px] sm:w-auto sm:h-auto" />
            </div>

            {/* Profile Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-[50px] mt-5 sm:mt-2">

                {/* Right Section */}
                <div className="flex flex-col gap-5 sm:gap-[30px] lg:gap-[35px] min-w-0">

                    <ProfileInfo title="نام و نام خانوادگی" value={profile.fullName || profile.name} />

                    <ProfileInfo title="کد ملی" value={profile.nationalCode} />

                    <ProfileInfo title="ایمیل" value={profile.gmail || profile.email} />

                    <ProfileInfo title="تاریخ تولد" value={profile.birthDate} />

                    <ProfileInfo title="جنسیت" value={profile.gender} />

                    <div className="flex flex-col gap-[4px] min-w-0">
                        <p className="text-right text-[13px] sm:text-[15px] lg:text-[17px] leading-[1.8] text-[rgba(171,171,171,1)]">
                            درباره من :
                        </p>
                        <p className="text-[13px] sm:text-[15px] lg:text-[17px] text-[rgba(204,110,0,1)] text-justify break-words">
                            {profile.aboutMe || "--"}
                        </p>
                    </div>

                </div>

                {/* Left Section */}
                <div className="flex flex-col gap-5 sm:gap-[30px] lg:gap-[35px] min-w-0">

                    <ProfileInfo title="شماره همراه" value={profile.phoneNumber} />

                    <ProfileInfo title="تلگرام" value={profile.telegram} />

                    <ProfileInfo title="لینکدین" value={profile.linkedIn} />

                    <ProfileInfo title="آدرس" value={profile.address} />

                    {/* Location Information */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 sm:gap-[25px]">

                        <div className="flex flex-col gap-5 sm:gap-[30px] lg:gap-[35px] flex-1 min-w-0 w-full">
                            <ProfileInfo title="طول جغرافیایی" value={profile.longitude} />

                            <ProfileInfo title="عرض جغرافیایی" value={profile.latitude} />
                        </div>

                        {/* Map */}
                        <div className="w-[100px] h-[100px] sm:w-[110px] sm:h-[110px] lg:w-[120px] lg:h-[120px] shrink-0 rounded-full bg-[rgba(242,242,242,1)] shadow-[0px_1px_3px_rgba(0,0,0,0.25)]">
                            {/* Map Image */}
                        </div>

                    </div>

                </div>

            </div>

            {/* Edit Button */}
            <button className="flex items-center justify-center gap-[8px] w-[113px] h-[30px] border border-[rgba(1,206,201,1)] rounded-[5px] text-[12px] sm:text-[14px] text-[rgba(0,86,83,1)] mx-auto mt-8 sm:mt-[40px]">
                ویرایش <img src={editBtn} alt="edit" />
            </button>

        </div>
    );
};

export default UserProfile;
