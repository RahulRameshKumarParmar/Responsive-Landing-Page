export default function FavouriteAppsSection() {
  return (
    <section className='relative before:absolute before:inset-0 before:content-[""] before:bg-[url("../Hero-section.svg")] before:bg-no-repeat before:bg-size-[141%_auto]  before:bg-center py-[140px] before:z-0'>
      <div className='relative flex items-center max-w-[1480px] mx-auto z-10 gap-25'>

        <div>
          <img loading='lazy' className="max-w-[582px]" src="../Apps bg.webp" alt="work together image explaination" />
        </div>

        <div>
          <h1 className='not-italic font-bold text-[64px] leading-[77px] tracking-[-0.02em] text-[#FFFFFF] order-none self-stretch flex-grow-0'>Work with Your <br /> Favorite Apps Using <br /> whitepace</h1>

          <p className='not-italic font-normal text-[18px] leading-[30px] text-[#FFFFFF] order-1 self-stretch flex-grow-0 mt-6 mb-[60px]'>Whitepace teams up with your favorite software. Integrate with over 1000+ apps with Zapier to have all the tools you need for your project success.</p>

          <button className='inline-flex justify-center items-center px-[24px] py-[16px] gap-[10px] h-[60px] bg-[#4F9CF9] rounded-[8px] order-1 flex-grow-0 not-italic font-["Inter"] font-medium text-[18px] leading-[23px] text-white after:content-[""] after:bg-[url("../right-arrow.svg")] after:bg-no-repeat after:w-2.5 after:h-2.5 hover:after:translate-x-3 after:transition-transform'>Read more</button>
        </div>
      </div>
    </section>
  )
}
