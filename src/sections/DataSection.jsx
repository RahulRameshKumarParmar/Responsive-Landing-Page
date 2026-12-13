export default function DataSection() {
    return (
        <section className='relative py-[140px]'>
            <div className='w-full flex items-center pt-25 pb-[140px]  max-w-[1480px] mx-auto'>
                <div className="relative w-fit">

                    <h1 className='not-italic font-bold text-[72px] leading-[87px] tracking-[-0.02em] text-[#212529] order-none self-stretch flex-grow-0 relative z-1'>100% your data</h1>

                    <img loading='lazy' className="absolute top-18 left-50 z-0" src="../small yellow uynderline.svg" alt="underline design" />

                    <p className='relative z-1 not-italic font-normal text-[18px] leading-[30px] text-[#212529] order-1 self-stretch flex-grow-0 mt-6 mb-[60px]'>The app is open source and your notes are saved to an open format, so you'll always have access to them. Uses End-To-End Encryption (E2EE) to secure your notes and ensure no-one but yourself can access them.
                    </p>

                    <button className='inline-flex relative z-1  justify-center items-center px-[40px] py-[20px] gap-[10px] h-[60px] bg-[#4F9CF9] rounded-[6px] order-1 flex-grow-0 not-italic font-["Inter"] font-medium text-[18px] leading-[23px] text-white after:content-[""] after:bg-[url("../right-arrow.svg")] after:bg-no-repeat after:w-2.5 after:h-2.5 hover:after:translate-x-3 after:transition-transform'>Read more</button>
                </div>

                <div>
                    <img loading='lazy' className="max-w-[721px]" src="../your-data-img.jpg" alt="work together image explaination" />
                </div>
            </div>
        </section>
    )
}
