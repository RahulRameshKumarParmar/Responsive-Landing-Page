export default function CustomizeSection() {
    return (
        <section className='relative py-[140px]'>
            <div className='w-full flex items-center pt-25 pb-[140px]  gap-25 max-w-[1480px] mx-auto'>
                <div className='w-[88.7%] h-[532px] bg-[#C4DEFD]'></div>

                <div className="relative w-fit">

                    <h1 className='not-italic font-bold text-[72px] leading-[87px] tracking-[-0.02em] text-[#212529] order-none self-stretch flex-grow-0 relative z-1'>Customise it
to <br /> your needs</h1>

                    <img loading='lazy' className="absolute top-29 -left-5 z-0" src="../Yellow Underline.svg" alt="underline design" />

                    <p className='relative z-1 not-italic font-normal text-[18px] leading-[30px] text-[#212529] order-1 self-stretch flex-grow-0 mt-6 mb-10 max-w-[95%]'>Customise the app with plugins, custom themes and multiple text editors (Rich Text or Markdown). Or create your own scripts and plugins using the Extension API.
                    </p>

                    <button className='inline-flex relative z-1  justify-center items-center px-[40px] py-[20px] gap-[10px] h-[60px] bg-[#4F9CF9] rounded-[6px] order-1 flex-grow-0 not-italic font-["Inter"] font-medium text-[18px] leading-[23px] text-white after:content-[""] after:bg-[url("../right-arrow.svg")] after:bg-no-repeat after:w-2.5 after:h-2.5 hover:after:translate-x-3 after:transition-transform'>Let’s Go</button>
                </div>
            </div>
        </section>
    )
}
