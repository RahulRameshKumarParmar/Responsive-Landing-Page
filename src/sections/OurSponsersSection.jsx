export default function OurSponsersSection() {
    return (
        <section className='relative py-[140px]'>
            <div className='w-full flex items-center  max-w-[1480px] mx-auto'>
                <div className="relative w-fit flex flex-col justify-center  items-center w-full">

                    <h1 className='not-italic font-bold text-[72px] leading-[87px] tracking-[-0.02em] text-[#212529] order-none self-stretch flex-grow-0 relative z-1 text-center'>Our sponsors</h1>

                    <img loading='lazy' className="absolute top-17 right-130 z-0" src="../small yellow uynderline.svg" alt="underline design" />

                    {/* Logos */}
                    <div className="w-full flex items-center justify-around mt-25">
                        <img loading='lazy' src="../Apple.svg" alt="Apple Logo" />
                        <img loading='lazy' src="../Microsoft.svg" alt="Microsoft Logo" />
                        <img loading='lazy' src="../Slack.svg" alt="Slack Logo" />
                        <img loading='lazy' src="../Google.svg" alt="Google Logo" />
                    </div>
                </div>
            </div>
        </section>
    )
}
