import React, { useState } from 'react'
import UserPanelMenu from './UserPanelMenu'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import profile1 from "./../../../../assets/pictures/profile/profile(1).png"

const UserPanel = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    const menuState = [
        { id: 1, name: "داشبورد", pageRoute: "/userpanel/dashboard" },
        { id: 2, name: "اطلاعات کاربری", pageRoute: "/userpanel/userprofile" },
        { id: 3, name: "دوره های من", pageRoute: "/userpanel/mycourses" },
        { id: 4, name: "دوره های رزرو شده", pageRoute: "/userpanel/myreservecourse" },
        { id: 5, name: "دیدگاه های من", pageRoute: "/userpanel/mycomments" },
        { id: 6, name: "علاقه مندی ها", pageRoute: "/userpanel/myfavorites" },
        { id: 7, name: "تنظیمات امنیتی", pageRoute: "/userpanel/securitysetting" }
    ]

    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken")
        navigate("/Authentication/login/step1")
    }

    return (
        <div dir='rtl'  className=" mt-4 relative mx-auto w-full max-w-[1250px] min-h-[500px] lg:min-h-[813px] rounded-[15px] shadow-[0px_1px_10px_0px_rgba(0,0,0,0.25)] overflow-hidden flex bg-white">

            {/* Sidebar */}
            <aside className={` absolute lg:relative z-30 top-0 right-0 h-full w-[250px] sm:w-[280px] lg:w-[308px] shrink-0 bg-[#01CEC9] flex flex-col items-center text-[rgba(0,59,57,1)] transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0`}>

                {/* Profile */}
                <div className="mt-8 lg:mt-[47px] w-[90px] h-[90px] lg:w-[125px] lg:h-[125px] rounded-full bg-[whitesmoke] overflow-hidden shrink-0">
                    <img src={profile1} alt="Profile" className="w-full h-full object-cover" />
                </div>

                <div className="text-[17px] lg:text-[20px] mt-4 lg:mt-[21px]">فلان فلانی خوش آمدید</div>

                {/* Divider */}
                <div className="w-[calc(100%-50px)] h-[1px] mx-[25px] my-6 lg:my-[30px] bg-[rgba(20,186,182,1)] shrink-0" />

                {/* Menu */}
                <div className="w-[calc(100%-25px)] mr-[25px]">
                    {menuState.map((item) => (
                        <div key={item.id} onClick={() => setMenuOpen(false)}>
                            <UserPanelMenu pageName={item.name} pageRouter={item.pageRoute} />
                        </div>
                    ))}
                </div>

                {/* Logout */}
                <div onClick={handleLogout} className="mt-auto mb-8 lg:mb-14 cursor-pointer hover:opacity-70 text-[17px] lg:text-[20px]">
                    خروج از حساب
                </div>
            </aside>

            {/* Overlay */}
            {menuOpen && (
                <div onClick={() => setMenuOpen(false)} className="absolute inset-0 z-20 bg-black/30 lg:hidden" />
            )}

            {/* Main Content */}
            <main className="w-full min-w-0 flex-1 min-h-[500px] flex flex-col items-center relative py-16 px-4 sm:py-20 sm:px-8 lg:py-[100px] lg:px-[70px]">

                {/* Hamburger Menu */}
                <div className="absolute top-5 right-5 flex items-center gap-3 lg:hidden z-10">
                    <button onClick={() => setMenuOpen(!menuOpen)} className="w-9 h-9 flex items-center justify-center" aria-label="باز و بسته کردن منو">
                        {menuOpen ? (
                            <span className="text-3xl leading-none">×</span>
                        ) : (
                            <span className="text-2xl">☰</span>
                        )}
                    </button>
                </div>

                {/* Home */}
                <Link to="/" className="w-[25px] h-[25px] lg:w-[30px] lg:h-[30px] absolute top-5 left-5 lg:top-[31px] lg:left-8">
                    <img src="/src/assets/pictures/common/Home.svg" alt="Home" className="w-full h-full" />
                </Link>

                {/* Outlet */}
                <div className="w-full min-w-0">
                    <Outlet />
                </div>

            </main>
        </div>
    )
}

export default UserPanel
