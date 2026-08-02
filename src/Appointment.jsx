import { Link } from "react-router-dom";
function Appointment() {
    return (
        <>
            <div className="container-for-appointment bg-[#D2F8DC] w-full px-[10px] md:px-[40px] py-[40px]">
                <div className="inner-container flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                    <img src="./src/assets/clock.png" alt="Clock Image"  className="w-full lg:w-[30vw]"/>

                    <div className="texts flex flex-col gap-8">
                        <div className="flex flex-col gap-2">
                            <h2 className="text-[45px] text-[#2E4F21] font-light lg:text-[60px]">Book an appointment now</h2>
                            <p className="text-[#2E4F21] font-light">Serving individuals and small businesses since 1987</p>
                        </div>

                        <Link to='/home' className="bg-[#2E4F21] text-white w-[150px] h-[40px] rounded-[16px] flex items-center justify-center">Contact Us</Link>
                    </div>

                </div>
            </div>
        </>
    );
}
export default Appointment;