export default function ExtensionSection() {
    return (
        <section className='relative bg-[#043873] py-[140px]'>
            <div className='flex items-center max-w-[1480px] mx-auto z-10'>
                <div>
                    <h1 className='not-italic font-bold text-[64px] leading-[77px] tracking-[-0.02em] text-[#FFFFFF] order-none self-stretch flex-grow-0'>Use as Extension</h1>

                    <p className='not-italic font-normal text-[18px] leading-[30px] text-[#FFFFFF] order-1 self-stretch flex-grow-0 mt-6 mb-10'>Use the web clipper extension, available on Chrome and Firefox, to save web pages or take screenshots as notes.
</p>

                    <button className='inline-flex justify-center items-center px-[40px] py-[20px] gap-[10px] h-[60px] bg-[#4F9CF9] rounded-[6px] order-1 flex-grow-0 not-italic font-["Inter"] font-medium text-[18px] leading-[23px] text-white after:content-[""] after:bg-[url("../right-arrow.svg")] after:bg-no-repeat after:w-2.5 after:h-2.5 hover:after:translate-x-3 after:transition-transform'>Let’s Go</button>
                </div>

                <div className='w-[52.1%] h-[479px] bg-[#C4DEFD]'></div>
            </div>
        </section>
    )
}
