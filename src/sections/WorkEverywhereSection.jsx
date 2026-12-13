export default function WorkEverywhereSection() {
    return (
        <section className='relative py-[140px] bg-[#043873]'>
            <div className='w-full flex items-center  max-w-[1480px] mx-auto'>
                <div className="relative w-fit flex flex-col justify-center  items-center">

                    <img loading='lazy' className="absolute -top-80 -left-50 z-0" src="../BACKGROUND.svg" alt="round circle background design" />

                    <h1 className='not-italic font-bold text-[72px] leading-[87px] tracking-[-0.02em] text-[#FFFFFF] order-none self-stretch flex-grow-0 relative z-1 text-center'>Your work, everywhere you are</h1>

                    <img loading='lazy' className="absolute top-17 right-50 z-0" src="../Blue underline.svg" alt="underline design" />

                    <p className='relative z-1 not-italic font-normal text-[18px] leading-[30px] text-[#FFFFFF] order-1 self-stretch flex-grow-0 mt-6 mb-[60px] max-w-[70%] mx-auto text-center'>Access your notes from your computer, phone or tablet by synchronising with various services, including whitepace, Dropbox and OneDrive. The app is available on Windows, macOS, Linux, Android and iOS. A terminal app is also available!
                    </p>

                    <button className='inline-flex relative z-1  justify-center items-center px-[40px] py-[20px] gap-[10px] h-[60px] bg-[#4F9CF9] rounded-[6px] order-1 flex-grow-0 not-italic font-["Inter"] font-medium text-[18px] leading-[23px] text-white after:content-[""] after:bg-[url("../right-arrow.svg")] after:bg-no-repeat after:w-2.5 after:h-2.5 hover:after:translate-x-3 after:transition-transform cursor-pointer'>Try Taskey</button>
                </div>
            </div>
        </section>
    )
}
