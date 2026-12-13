export default function ProjectManagementSection() {
    return (
        <section className='w-full h-[1558px] py-[140px] px-4 max-w-[1480px] mx-auto'>
            <div className='flex items-center'>
                <div className="relative">

                    <img loading='lazy' className="absolute top-15 -left-92 z-0" src="../Grey Circle BG.svg" alt="round circle background design" />

                    <h1 className='not-italic font-bold text-[72px] leading-[87px] tracking-[-0.02em] text-[#212529] order-none self-stretch flex-grow-0 relative z-1'>Project <br /> Management</h1>

                    <img loading='lazy' className="absolute top-30 z-0" src="../Yellow Underline.svg" alt="underline design" />

                    <p className='relative z-1 not-italic font-normal text-[18px] leading-[30px] text-[#212529] order-1 self-stretch flex-grow-0 mt-6 mb-10 w-[82%]'>Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.</p>

                    <button className='inline-flex relative z-1  justify-center items-center px-[40px] py-[20px] gap-[10px] h-[60px] bg-[#4F9CF9] rounded-[6px] order-1 flex-grow-0 not-italic font-["Inter"] font-medium text-[18px] leading-[23px] text-white after:content-[""] after:bg-[url("../right-arrow.svg")] after:bg-no-repeat after:w-2.5 after:h-2.5 hover:after:translate-x-3 after:transition-transform'>Get Started</button>
                </div>

                <div className='w-[76.3%] h-[549px] bg-[#C4DEFD]'></div>
            </div>

            <div className='w-full flex items-center pt-25 pb-[140px]  gap-25'>
                <div>
                    <img loading='lazy' className="max-w-[710px]" src="../Work Together Image.jpg" alt="work together image explaination" />
                </div>
                
                <div className="relative w-fit">

                    <h1 className='not-italic font-bold text-[72px] leading-[87px] tracking-[-0.02em] text-[#212529] order-none self-stretch flex-grow-0 relative z-1'>Work together</h1>

                    <img loading='lazy' className="absolute top-19 left-50 z-0" src="../small yellow uynderline.svg" alt="underline design" />

                    <p className='relative z-1 not-italic font-normal text-[18px] leading-[30px] text-[#212529] order-1 self-stretch flex-grow-0 mt-6 mb-10'>With whitepace, share your notes with your colleagues and collaborate on them.
You can also publish a note to the internet and share the URL with others.
</p>

                    <button className='inline-flex relative z-1  justify-center items-center px-[40px] py-[20px] gap-[10px] h-[60px] bg-[#4F9CF9] rounded-[6px] order-1 flex-grow-0 not-italic font-["Inter"] font-medium text-[18px] leading-[23px] text-white after:content-[""] after:bg-[url("../right-arrow.svg")] after:bg-no-repeat after:w-2.5 after:h-2.5 hover:after:translate-x-3 after:transition-transform'>Try it now</button>
                </div>
            </div>
        </section>
    )
}
