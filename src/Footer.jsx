import { Link } from "react-router-dom";
function Footer() {
    return (
        <footer className="w-full bg-[#2E4F21] text-white p-8 xl:p-28">
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-5">
                <h2 className="name text-[18px] lg:text-[20px]">Noble Finances</h2>
                <div className="links flex items-center justify-between">
                    <Link to='/services' className="text-[16px]">Services</Link>
                    <Link to='/appointment' className="bg-white text-[#2E4F21] rounded-[14px] w-[200px] h-[35px] flex items-center justify-center">Book an Appointment</Link>
                </div>
            </div>

            <div className="font-light flex flex-col md:flex-row md:justify-between gap-5">
                <p>Financial Clarity You Can Trust <br />
                    Trusted financial guidance for every stage of life and business since 1987</p>

                    <p>&copy; Nobel Finance. Copy right {new Date().getFullYear()}. All right Reserved</p>
            </div>
            </div>

        </footer>
    );
}
export default Footer;