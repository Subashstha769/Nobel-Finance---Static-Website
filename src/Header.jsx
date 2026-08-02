import { Link } from "react-router-dom";
function Header() {
    return (
        <header className="w-full h-[60px] lg:h-[90px]  bg-[#A0F1BD] flex items-center justify-center">
            <nav className="w-full md:w-[95%] h-full px-[4px] md:px-0  flex items-center justify-between">
                <div className="logo">
                    <Link to="/" className="text-[16px] lg:text-[20px] text-[#2E4F21] font-bold ">Noble Finance</Link>
                </div>
                <ul className="link flex items-center justify-center gap-5">
                    <li> <Link to="/services" className="text-[10px] sm:text-[12px] md:text-[14px] lg:text-[16px] text-[#2E4F21]">Services</Link></li>
                    <li><Link to="/appointment" className="button border-[1px] border-[#2E4F21] rounded-[4px] px-[2px] lg:px-[4px] py-[4px] md:py-[6px] lg:py-[8px] hover:bg-[#2E4F21] hover:text-white text-[10px] sm:text-[12px] md:text-[14px] lg:text-[16px">Book an appoinment</Link></li>

                </ul>
            </nav>

        </header>
    );
}
export default Header;