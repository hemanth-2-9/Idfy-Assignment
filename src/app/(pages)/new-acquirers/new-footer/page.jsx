"use client"
import Image from "next/image";

export default function Footer() {
    function handleSignup() {
        const i5 = document.getElementById("in5");
        const v5 = i5.value.trim();
        if (!v5.endsWith("@gmail.com")) {
            alert("Email must end with @gmail.com");
            return;
        }
        alert("Succesfull SignUp!!");
        i5.value = "";

    }
    function handleSubmit() {
        try {
            const i1 = document.getElementById("in1");
            const i2 = document.getElementById("in2");
            const i3 = document.getElementById("in3");
            const i4 = document.getElementById("in4");

            const v1 = i1.value.trim();
            const v2 = i2.value.trim();
            const v3 = i3.value.trim();
            const v4 = i4.value.trim();

            if (!v1 || !v2 || !v3 || !v4) {
                alert("Please fill all fields");
                return;
            }

            if (!v3.endsWith("@gmail.com")) {
                alert("Email must end with @gmail.com");
                return;
            }

            if (v4.length < 10) {
                alert("Please enter a valid mobile number");
                return;
            }

            alert("Submitted Successfully!!");
            i1.value = "";
            i2.value = "";
            i3.value = "";
            i4.value = "";

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="relative mt-100 md:mt-100 w-full lg:mt-70">

            <section className="absolute -top-80 md:-top-60 lg:-top-32 left-0 w-full z-10">
                <div className="px-10 min-w-xl max-w-7xl mx-auto md:px-6">
                    <div className="bg-[#21406C] rounded-xl p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 text-white shadow-xl">

                        <div className="space-y-4">
                            <h2 className="text-3xl font-semibold">
                                Ready to build your <span className="font-bold">TrustStack?</span>
                            </h2>
                            <p className="text-sm text-gray-200 max-w-md">
                                Join leading Payment Providers who scale with confidence using
                                IDfy’s comprehensive verification platform.
                            </p>
                            <button className="bg-red-600 px-6 py-2 rounded-full text-sm font-medium" onClick={handleSubmit}>
                                Schedule a Demo
                            </button>
                        </div>


                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" id='in1' className="bg-white rounded-md text-gray-700 focus:outline-none p-1" placeholder="First Name" required />
                            <input type="text" id="in2" className="bg-white rounded-md text-gray-700 focus:outline-none p-1" placeholder="Last Name" required />
                            <input type="email" id="in3" className="bg-white rounded-md text-gray-700 focus:outline-none p-1" placeholder="Work Email" required />
                            <input type="text" id="in4" className="bg-white rounded-md text-gray-700 focus:outline-none p-1" placeholder="Mobile No." required />
                            <textarea
                                className="input col-span-2 h-24 resize-none bg-white rounded-md text-gray-700 focus:outline-none p-1"
                                placeholder="Message"
                            />
                        </div>
                    </div>
                </div>
            </section>


            <footer className="bg-[#2B2B2B] px-10 min-w-xl">
                <div className="w-full text-white pt-52">
                    <div className="max-w-7xl mx-auto md:px-6 md:py-16 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-10">
                        <div className="space-y-4">
                            <Image src="/imgg.png" alt="logo" width={80} height={80} />
                            <div className="flex gap-3">
                                <Image src="/insta.png" alt="insta" width={28} height={28} />
                                <Image src="/utube.png" alt="youtube" width={28} height={28} />
                                <Image src="/linkedin.png" alt="linkedin" width={28} height={28} />
                            </div>
                        </div>


                        <div>
                            <h4 className="font-semibold mb-3">Signup for Our Newsletter</h4>
                            <div className="space-y-2 text-xs">
                                <label className="flex gap-2">
                                    <input type="checkbox" /> Trust Issues (HR)
                                </label>
                                <label className="flex gap-2">
                                    <input type="checkbox" /> Trust Issues (FS)
                                </label>
                                <label className="flex gap-2">
                                    <input type="checkbox" /> Trust Issues (International)
                                </label>
                            </div>

                            <input
                                className="mt-3 w-full rounded-full px-2 py-1 text-black text-sm bg-white"
                                placeholder="Email" id="in5" required
                            />
                            <button className="mt-2 w-full bg-blue-600 rounded-full py-1 text-sm cursor-pointer" onClick={handleSignup}>
                                Signup
                            </button>
                        </div>

                        <FooterCol title="Menu" items={["Industries", "Usecases", "Platforms", "About Us"]} />
                        <FooterCol title="Features" items={["Dashboard Analytics", "Account Connection", "Billing & Invoice", "Transactions"]} />
                        <FooterCol title="Resources" items={["Blogs", "Business Insights", "Podcasts", "Webinars"]} />
                    </div>


                    <div className="relative w-full mt-24 h-[30vh] md:h-[10vh] lg:h-[10vh]">
                        <h1 className="absolute inset-0 transform translate-y-7 2xl:translate-y-13 md:translate-y-10 lg:translate-y-10 flex items-end justify-center text-[14vw] sm:text-[15vw] md:text-[12vw] lg:text-[11vw] 2xl:text-[9vw] font-bold leading-none pb-4 md:pb-6">
                            Trust Matters.
                        </h1>
                    </div>

                </div>
            </footer>
            <div className="w-full bg-white text-black text-xs p-6">
                <div className="max-w-7xl mx-auto px-6 flex flex-row items-center justify-between gap-20">
                    <p>© Baldor Technologies Pvt Ltd, CIN: U74900MH2011PTC291275</p>
                    <p>Terms & Conditions | Privacy Policy</p>
                </div>
            </div>
        </div>
    );
}

function FooterCol({ title, items }) {
    return (
        <div>
            <h4 className="font-semibold mb-3">{title}</h4>
            <ul className="space-y-2 text-sm text-gray-300">
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </div>
    );
}