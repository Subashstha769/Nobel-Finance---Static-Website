import { Link } from "react-router-dom";
function Services() {
    return (
        <>
            <div className=" min-h-[640px]  md:min-h-[550px] lg:min-h-[650px] px-[10px] py-[50px] md:py-0 md:flex md:items-center ">
                <div className="inner-hero-contianer-service flex flex-col md:flex-row-reverse gap-5 md:gap-10 lg:items-center lg:justify-between">
                    <img src="./src/assets/service.png" alt="Laptop Icon" className="md:w-[320px] lg:w-[500px] xl:w-auto" />

                    <div className="texts flex flex-col gap-8 lg:gap-10">
                        <div>
                            <h1 className="text-[#2E4F21] text-[40px] lg:text-[50px] xl:text-[90px]">Your Financial Journey, Clearly Defined</h1>
                            <p className="text-[#2E4F21] font-light">Trusted financial guidance for every stage of life and business since 1987</p>
                        </div>

                        <Link to="/appointment" className="button bg-[#2E4F21] w-[210px] h-[40px] rounded-[12px] text-white flex items-center justify-center">Connect with our experts</Link>
                    </div>
                </div>
            </div>

            {/* Building Image */}
            <div className="continer-for-image border w-full">
                <img src="./src/assets/building.png" alt="Building Image" className="w-full" />
            </div>

            {/* A Simple Onboarding */}
            <div className="container-for-onboarding px-[10px] md:px-[40px] py-[40px] flex flex-col gap-5">
                <section className="onboarding-text  pb-20 ">
                    <p className="text-[14px] text-[#2E4F21]">How it works</p>
                    <h2 className="text-[40px] text-[#2E4F21] font-light">A simple onboarding</h2>
                    <p className="text-[#2E4F21] font-light">Serving individuals and small businesses since 1987</p>
                </section>

                <section className=" flex flex-col lg:flex-row gap-5">
                    <div className="text-[#2E4F21] text-[70px] font-thin">1</div>
                    <div className=" p-10 flex flex-col lg:flex-row gap-10 ">
                        <div className="flex flex-col gap-2">
                            <h2 className="text-[#2E4F21] text-[35px] font-light">Our tax advisors write you a plan</h2>
                            <p className="text-[#2E4F21] font-light">Accurately prepare and file personal and business tax returns to maximize deductions and ensure compliance.</p>
                        </div>
                        <img src="./src/assets/pencil.png" alt="Pencil Image" className="w-full" />
                    </div>
                </section>

                <section className=" flex flex-col lg:flex-row gap-5">
                    <div className="text-[#2E4F21] text-[70px] font-thin">2</div>
                    <div className=" p-10 flex flex-col lg:flex-row gap-10 ">
                        <div className="flex flex-col gap-2">
                            <h2 className="text-[#2E4F21] text-[35px] font-light">Onboard us to your finances</h2>
                            <p className="text-[#2E4F21] font-light">Offer expert guidance and representation to resolve tax audits and disputes with confidence.</p>
                        </div>
                        <img src="./src/assets/poisa.png" alt="Poisa Image" className="w-full" />
                    </div>
                </section>

                <section className=" flex flex-col lg:flex-row gap-5">
                    <div className="text-[#2E4F21] text-[70px] font-thin">3</div>
                    <div className=" p-10 flex flex-col lg:flex-row gap-10 ">
                        <div className="flex flex-col gap-2">
                            <h2 className="text-[#2E4F21] text-[35px] font-light">We solve the rest</h2>
                            <p className="text-[#2E4F21] font-light">Maintain organized financial records and provide clear reports to support business growth and financial health.</p>
                        </div>
                        <img src="./src/assets/rubic.png" alt="Rubic Image" className="w-full" />
                    </div>
                </section>

            </div>

            {/* Philosophy */}
            <div className="container-for-philosophy w-full px-[10px] md:px-[40px] py-[40px]">
                <div className="inner-container flex flex-col gap-5">
                    <div className="flex flex-col items-center">
                        <p className="heading text-[#2E4F21] text-[12px] font-light">Philosophy</p>
                        <h2 className="text-[#2E4F21] text-[30px]">We believe:</h2>
                    </div>

                    <div className="bg-[#A0F1BD] px-[16px] py-[30px] rounded-[16px] flex flex-col gap-10 items-center">
                        <p className="text-[#2E4F21] font-light">01</p>
                        <p className="text-[#2E4F21] text-[18px] md:text-[20px] lg:text-[35px] text-center">In empowering individuals and small businesses with the knowledge and tools they need to achieve lasting financial confidence.</p>
                    </div>

                    <div className="bg-[#A0F1BD] px-[16px] py-[30px] rounded-[16px] flex flex-col gap-10 items-center">
                        <p className="text-[#2E4F21] font-light">02</p>
                        <p className="text-[#2E4F21] text-[18px] md:text-[20px] lg:text-[35px] text-center">That personalized, trusted guidance, built on decades of experience, is the foundation of a successful financial partnership.</p>
                    </div>

                    <div className="bg-[#A0F1BD] px-[16px] py-[30px] rounded-[16px] flex flex-col gap-10 items-center">
                        <p className="text-[#2E4F21] font-light">03</p>
                        <p className="text-[#2E4F21] text-[18px] md:text-[20px] lg:text-[35px] text-center">In simplifying complex financial matters, providing clear, actionable strategies that pave the way for your financial well-being.</p>
                    </div>

                </div>

            </div>

            {/* Last Continer */}
            <div className="contianer-for-calculator w-full bg-[#F4F7F5] px-[10px] md:px-[40px] py-[40px]">
                <div className="inner-div grid grid-cols-1 grid-rows-2 md:gap-5 md:grid-cols-2 md:grid-rows-1">
                    <img src="./src/assets/calculator.png" alt="Calculator" className="w-full md:col-start-2" />
                    <div className="flex items-center justify-center md:col-start-1 md:row-start-1">
                        <div className="texts flex flex-col gap-14 items-center">
                            <h2 className="text-[#2E4F21] text-[40px] xl:text-[60px] text-center">Say goodbye to taxes of the past</h2>
                            <Link to="/appointment" className="button bg-[#2E4F21] w-[210px] h-[40px] rounded-[12px] text-white flex items-center justify-center">Connect with our experts</Link>
                        </div>
                    </div>

                </div>

            </div>

        </>
    );

}
export default Services;