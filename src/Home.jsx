import { Link } from "react-router-dom";
function Home() {
    return (
        <>
            <div className="hero w-full min-h-[640px] md:min-h-[550px] lg:min-h-[650px]  py-[15px] bg-[#A0F1BD] rounded-[0_0_20px_20px] flex items-center justify-center  ">
                <div className="inner-container w-[95%] h-auto flex flex-col items-center justify-center md:flex-row-reverse gap-4 ">
                    <img src="./src/assets/banner.png" alt="Banner Image" className="md:w-[300px] lg:w-auto" />

                    <div className="banner-texts flex flex-col gap-7 ">
                        <section className="text flex flex-col">
                            <h1 className="text-[#2E4F21] text-[40px] md:text-[50px] lg:text-[60px] xl:text-[90px]">Financial Clarity You Can Trust</h1>
                            <p className="text-[#2E4F21] font-light">Trusted financial guidance for every stage of life and business since 1987</p>
                        </section>
                        <Link to="/appointment" className="button text-[12px] text-white bg-[#2E4F21] w-[200px] h-[40px] flex items-center justify-center rounded-[6px] ">Connect with our experts</Link>
                    </div>
                </div>

            </div>
            <div className="outer-contianer-services w-full h-auto">
                <div className="inner-container-services py-[100px] md:py-[90px] px-[4px] md:px-[20px]">
                    <div className="services flex flex-col items-center justify-center gap-5">
                        <p className="text-[#2E4F21] text-[18px]">Services</p>
                        <h1 className="text-[#2E4F21] text-[50px] text-center">Let us handle the numbers, <br /> so you can handle your success.</h1>
                        <p className="text-center font-thin text-[16px]">Serving individuals and small businesses since 1987</p>
                        <Link to="/appointment" className="button px-4 py-2 bg-[#2E4F21] rounded-[4px] text-white">Schedule a call</Link>
                    </div>
                </div>

                {/* Tax Preparation */}
                <div className="inner-container-tax-preparation bg-[#F9F9F9] w-full h-auto py-[5px] md:py-[25px] px-[15px] flex justify-start ">
                    <div className="tax bg-[#A0F1BD] rounded-2xl py-[40px]  px-[20px] md:px-[30px] flex flex-col md:flex-row items-center justify-between gap-10 lg:w-[90%] xl:w-[60%]">
                        <img src="./src/assets/tax.png" alt="Tax PNG" className="w-full h-auto lg:w-[393px] " />

                        <div className="tax-preparation-texts flex flex-col gap-10 ">
                            <section className="texts flex flex-col gap-4">
                                <h2 className="text-[30px] text-[#2E4F21]">Tax Preparation & Filing</h2>
                                <p className="text-[#2E4F21]">Accurately prepare and file personal and business tax returns to maximize deductions and ensure compliance.</p>
                            </section>

                            <section className="flex gap-5 ">
                                <div className="bg-white rounded-md text-[10px] md:text-[12px] text-black py-2 px-3 ">1099 taxes</div>
                                <div className="bg-white rounded-md text-[10px] md:text-[12px] text-black py-2 px-3 ">Dependents</div>
                                <div className="bg-white rounded-md text-[10px] md:text-[12px] text-black py-2 px-3 ">Trust Taxes</div>
                            </section>
                        </div>
                    </div>

                </div>

                {/* Audit Assistance */}
                <div className="inner-container-audit bg-[#F9F9F9] w-full h-auto py-[5px] md:py-[25px] px-[15px] flex justify-end">
                    <div className="tax bg-[#A0F1BD] rounded-2xl py-[40px]  px-[20px] md:px-[30px] flex flex-col md:flex-row-reverse items-center justify-between gap-10 lg:w-[80%] xl:w-[60%]">
                        <img src="./src/assets/audit.png" alt="Tax PNG" className="w-full h-auto md:w-[313px] " />

                        <div className="audit-texts flex flex-col gap-10 ">
                            <section className="texts flex flex-col gap-4">
                                <h2 className="text-[30px] text-[#2E4F21]">IRS Audit Assistance</h2>
                                <p className="text-[#2E4F21]">Offer expert guidance and representation to resolve tax audits and disputes with confidence.</p>
                            </section>

                            <section className="flex gap-5 ">
                                <div className="bg-white rounded-md text-[10px] md:text-[12px] text-black py-2 px-3 ">1099 taxes</div>
                                <div className="bg-white rounded-md text-[10px] md:text-[12px]  text-black py-2 px-3 ">Dependents</div>
                                <div className="bg-white rounded-md text-[10px] md:text-[12px]  text-black py-2 px-3 ">Trust Taxes</div>
                            </section>
                        </div>


                    </div>

                </div>
                {/* Book keeping and Accounting */}
                <div className="inner-container-bookkeeping bg-[#F9F9F9] w-full h-auto py-[5px] md:py-[25px] px-[15px] flex justify-start ">
                    <div className="book bg-[#A0F1BD] rounded-2xl py-[40px]  px-[20px] md:px-[30px] flex flex-col md:flex-row items-center justify-between gap-10 lg:w-[90%] xl:w-[60%]">
                        <img src="./src/assets/book.png" alt="Tax PNG" className="w-full h-auto lg:w-[393px] " />

                        <div className="tax-preparation-texts flex flex-col gap-10 ">
                            <section className="texts flex flex-col gap-4">
                                <h2 className="text-[30px] text-[#2E4F21]">Bookkeeping & Accounting</h2>
                                <p className="text-[#2E4F21]">Maintain organized financial records and provide clear reports to support business growth and financial health.</p>
                            </section>

                            <section className="flex gap-5 ">
                                <div className="bg-white rounded-md text-[10px] md:text-[12px] text-black py-2 px-3 ">1099 taxes</div>
                                <div className="bg-white rounded-md text-[10px] md:text-[12px] text-black py-2 px-3 ">Dependents</div>
                                <div className="bg-white rounded-md text-[10px] md:text-[12px] text-black py-2 px-3 ">Trust Taxes</div>
                            </section>
                        </div>
                    </div>

                </div>
            </div>

            {/* Feedbacks */}
                <div className="inner-container-feedback w-full h-auto bg-[#F9F9F9] p-5">
                    <div className="feedback bg-white lg:bg-transparent p-4 flex flex-col gap-10">
                        <h2 className="text-[40px] text-[#2E4F21] text-center">Hear From Our Happy Client</h2>

                        <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-[auto_1fr] gap-7">
                            <section className="grid grid-cols-3 md:grid-cols-1 grid-rows-1 md:grid-rows-3">
                                <div className="md:bg-[#2E4F21] md:rounded-[10px] p-4 md:py-6 md:px-8">
                                    <div className="graphic-designer border-t-[2px] border-[#2E4F21] md:border-[#7D9276] flex flex-col gap-2">
                                        <h3 className="text-[#2E4F21] md:text-white break-words">Graphic Designer</h3>
                                        <p className="text-[#7D9276]">Ontario, Canada</p>
                                    </div>
                                </div>

                                <div className="p-4 md:py-6 md:px-8">
                                    <div className="graphic-designer border-t-[2px] border-[#2E4F21] flex flex-col gap-2">
                                        <h3 className="text-[#2E4F21] break-words ">Commercial Photographer</h3>
                                        <p className="text-[#7D9276]">Ontario, Canada</p>
                                    </div>
                                </div>

                                <div className="bg-[#2E4F21] md:bg-white lg:bg-transparent rounded-[10px] md:rounded-none p-4 md:py-6 md:px-8">
                                    <div className="graphic-designer border-t-[2px] border-[#7D9276] md:border-[#2E4F21] flex flex-col gap-2">
                                        <h3 className="text-white md:text-[#2E4F21] break-words">Stylist</h3>
                                        <p className="text-[#7D9276]">Austin, Texas</p>
                                    </div>
                                </div>

                            </section>
                            <section className="] flex flex-col gap-10 md:border-l-[1px] md:border-black md:px-10 ">
                                <p className="text-[#2E4F21] text-[24px]">"I used to worry about missing deductions, but with Noble Finance, I know I’m maximizing my savings.”</p>
                                <div className="flex items-center justify-between lg:justify-start lg:gap-10 ">
                                    <img src="./src/assets/margaret.png" alt="Margaret" />
                                    <p className="name text-[22px] md:text-[18px] text-[#2E4F21] font-light pr-5 md:pr-0">Margaret L., 24 years old</p>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>

                {/* Image */}
                <div className="image w-full">
                    <img src="./src/assets/Image break section.png" alt="Image break section" className="w-full" />
                </div>

                {/* Samrt Finance for everyone */}
                <div className="smart-finance-container px-2 py-16">
                    <div className="smart-finance-inner-container flex flex-col gap-16">
                        <section className="flex flex-col items-start justify-start lg:justify-between gap-5 lg:gap-20  lg:flex-row ">
                            <h2 className="text-[40px] text-[#2E4F21] flex-1 ">Smart Finance for everyone</h2>
                            <p className="text-light text-[#2E4F21] flex-1">At Noble Finance, we believe that financial confidence should be accessible to everyone—whether you’re a solo entrepreneur, managing a growing family, or running a small business.</p>
                        </section>
                        
                        <section className="flex flex-col lg:flex-row gap-7">
                            <div className="border-t-[2px] lg:border-t-0 lg:border-l-[2px] border-[#2E4F21] min-h-[300px] lg:p-10 flex flex-col items-start justify-evenly">
                                <img src="./src/assets/folder.png" alt="Folder Icon" />
                                <h3 className="text-[#2E4F21] text-[22px]">For Freelancers</h3>
                                <p className="text-light text-[#2E4F21]">Simplicity & Control</p>
                                <p className="text-light text-[#2E4F21]">Stay in charge of your income with seamless expense tracking, automated deductions, and smart tax strategies—so you can focus on doing what you love.</p>

                            </div>

                            <div className="border-t-[2px] lg:border-t-0 lg:border-l-[2px] border-[#2E4F21] min-h-[300px] lg:p-10 flex flex-col items-start justify-evenly">
                                <img src="./src/assets/user.png" alt="Folder Icon" />
                                <h3 className="text-[#2E4F21] text-[22px]">For Families</h3>
                                <p className="text-light text-[#2E4F21]">Stability & Security</p>
                                <p className="text-light text-[#2E4F21]">From budgeting tools to tax-saving insights, we help you plan for the future, maximize refunds, and keep your household finances running smoothly.</p>

                            </div>

                            <div className="border-t-[2px] lg:border-t-0 lg:border-l-[2px] border-[#2E4F21] min-h-[300px] lg:p-10 flex flex-col items-start justify-evenly">
                                <img src="./src/assets/earn.png" alt="Folder Icon" />
                                <h3 className="text-[#2E4F21] text-[22px]">For Small Businesses</h3>
                                <p className="text-light text-[#2E4F21]">Simplicity & Control</p>
                                <p className="text-light text-[#2E4F21]">Effortless bookkeeping, payroll solutions, and expert-backed tax support—so you can spend less time on finances and more time scaling your business.</p>

                            </div>
                        </section>
                    </div>

                </div>

                {/* Custom Build Plan */}
                <div className="container-for-plan w-full px-6 py-12  flex flex-col md:flex-row-reverse gap-5">
                    <img src="./src/assets/plan.png" alt="Plan Image"  className="w-full"/>

                    <div className="bg-[#2E4F21] rounded-[16px] w-full p-8 lg:p-16">
                        <div className="innerDiv flex flex-col gap-8">
                            <p className="text-white text-[22px] break-words xl:text-[50px]">A custom built plan for you</p>
                            <p className="text-white xl:text-[25px] font-light">At Noble Finances, we believe that tax filing should be seamless, accurate, and stress-free. Our approach is centered on three key pillars: simplicity, accuracy, and security.</p>
                            <Link to='/appointment' className="bg-white text-[#2E4F21] xl:text-[20px] rounded-[6px] w-[100px] xl:w-[125px] h-[30px] xl:h-[40px] flex items-center justify-center">Learn More</Link>
                        </div>

                    </div>

                </div>

                <div className="w-full px-6 lg:px-32 xl:px-52 py-12 lg:py-16 xl:py-28 ">
                    <div className="flex flex-col items-center justify-center gap-16">
                        <h2 className="text-[40px] text-[#2E4F21] text-center">We believe that tax filing should be seamless, accurate, and stress-free. Get started with Noble Finance today!</h2>
                        <Link to='/appointment'className="bg-[#2E4F21] rounded-lg text-white w-[230px] h-[45px] flex items-center justify-center ">Connect with our experts</Link>
                    </div>
                </div>
        </>

    );
}
export default Home;