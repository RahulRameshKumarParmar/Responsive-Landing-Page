import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

export default function TestimonialSection() {
  return (

    <section className='relative py-[140px]'>
      <div className='w-full flex flex-col items-center max-w-[1480px] mx-auto overflow-y-visible'>
        <div className="mb-[60px]">

          <h1 className='not-italic font-bold text-[72px] leading-[87px] tracking-[-0.02em] text-[#212529] order-none self-stretch flex-grow-0 relative z-1 text-center'>What Our Clients Says</h1>

          <img loading='lazy' className="absolute top-[175px] right-[476px] z-0" src="../Client Says Slash.svg" alt="underline design" />
        </div>
        <Swiper
          slidesPerView={3}
          spaceBetween={32}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          slidesPerGroup={3}
          loop={true}
          modules={[Pagination]}
          style={{paddingBottom: '70px'}}
          className="mySwiper w-full          [--swiper-pagination-color:#043873]
    [--swiper-pagination-bullet-inactive-color:#4F9CF9]
    [--swiper-pagination-bullet-inactive-opacity:1]
    [--swiper-pagination-bullet-size:12px]
    [--swiper-pagination-bullet-horizontal-gap:5px] 
        [--swiper-pagination-bottom:0px]"
        >
          <SwiperSlide>
            <div className='order-[0] flex flex-none grow flex-col items-start gap-15 rounded-lg bg-white px-10 py-15 shadow-[15px_10px_50px_rgba(0,_0,_0,_0.1)]'>
              {/* Review Section */}
              <div className='order-[0] box-border flex flex-none grow-0 flex-col items-start gap-8 self-stretch px-0 pt-0 pb-10 border-b border-b-neutral-800'>
                <img loading='lazy' src="../Blue Quote.svg" alt="Double Inverted Comma" />
                {/* Review */}
                <p className="order-1 h-22.5 w-96 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-7.5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
              </div>
              {/* Reviewer Details */}
              <div className='order-1 flex flex-none grow-0 flex-row gap-10.5 p-0'>
                <img loading='lazy' className='h-[95px] flex-none order-none flex-grow-0' src="../testimonial-img-1.jpg" alt="Reviewer Picture" />
                <div className='flex flex-col items-start p-0 gap-[15px] flex-none order-1 self-stretch flex-grow'>
                  <span className="font-['Inter'] not-italic font-semibold text-[24px] leading-[36px] text-[#212529] flex-none order-none self-stretch flex-grow-0">Oberon Shaw, MCH</span>
                  <span className="font-['Inter'] not-italic font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#212529] flex-none order-1 self-stretch flex-grow-0 w-[99%] ">Head of Talent Acquisition, North America</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='order-[0] flex flex-none grow flex-col items-start gap-15 rounded-lg bg-[#4F9CF9] px-10 py-15 '>
              {/* Review Section */}
              <div className='order-[0] box-border flex flex-none grow-0 flex-col items-start gap-8 self-stretch px-0 pt-0 pb-10 border-b border-b-white'>
                <img loading='lazy' src="../White Quote.svg" alt="Double Inverted Comma" />
                {/* Review */}
                <p className="order-1 h-22.5 w-96 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-7.5 font-normal tracking-[-0.02em] text-white not-italic">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
              </div>
              {/* Reviewer Details */}
              <div className='order-1 flex flex-none grow-0 flex-row items-end gap-10.5 p-0'>
                <img loading='lazy' className='h-[95px] flex-none order-none flex-grow-0' src="../testimonial-img-2.jpg" alt="Reviewer Picture" />
                <div className='flex flex-col items-start p-0 gap-[15px] flex-none order-1 self-stretch flex-grow'>
                  <span className="font-['Inter'] not-italic font-semibold text-[24px] leading-[36px] text-[#043873] flex-none order-none self-stretch flex-grow-0">Oberon Shaw, MCH</span>
                  <span className="font-['Inter'] not-italic font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#ffffff] flex-none order-1 self-stretch flex-grow-0 w-[99%]">Head of Talent Acquisition, North America</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='order-[0] flex flex-none grow flex-col items-start gap-15 rounded-lg bg-[#4F9CF9] px-10 py-15 '>
              {/* Review Section */}
              <div className='order-[0] box-border flex flex-none grow-0 flex-col items-start gap-8 self-stretch px-0 pt-0 pb-10 border-b border-b-white'>
                <img loading='lazy' src="../White Quote.svg" alt="Double Inverted Comma" />
                {/* Review */}
                <p className="order-1 h-22.5 w-96 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-7.5 font-normal tracking-[-0.02em] text-white not-italic">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
              </div>
              {/* Reviewer Details */}
              <div className='order-1 flex flex-none grow-0 flex-row items-end gap-10.5 p-0'>
                <img loading='lazy' className='h-[95px] flex-none order-none flex-grow-0' src="../testimonial-img-3.jpg" alt="Reviewer Picture" />
                <div className='flex flex-col items-start p-0 gap-[15px] flex-none order-1 self-stretch flex-grow'>
                  <span className="font-['Inter'] not-italic font-semibold text-[24px] leading-[36px] text-[#043873] flex-none order-none self-stretch flex-grow-0">Oberon Shaw, MCH</span>
                  <span className="font-['Inter'] not-italic font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#ffffff] flex-none order-1 self-stretch flex-grow-0 w-[99%]">Head of Talent Acquisition, North America</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Clone */}
          <SwiperSlide>
            <div className='order-[0] flex flex-none grow flex-col items-start gap-15 rounded-lg bg-white px-10 py-15 shadow-[15px_10px_50px_rgba(0,_0,_0,_0.1)]'>
              {/* Review Section */}
              <div className='order-[0] box-border flex flex-none grow-0 flex-col items-start gap-8 self-stretch px-0 pt-0 pb-10 border-b border-b-neutral-800'>
                <img loading='lazy' src="../Blue Quote.svg" alt="Double Inverted Comma" />
                {/* Review */}
                <p className="order-1 h-22.5 w-96 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-7.5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
              </div>
              {/* Reviewer Details */}
              <div className='order-1 flex flex-none grow-0 flex-row gap-10.5 p-0'>
                <img loading='lazy' className='h-[95px] flex-none order-none flex-grow-0' src="../testimonial-img-1.jpg" alt="Reviewer Picture" />
                <div className='flex flex-col items-start p-0 gap-[15px] flex-none order-1 self-stretch flex-grow'>
                  <span className="font-['Inter'] not-italic font-semibold text-[24px] leading-[36px] text-[#212529] flex-none order-none self-stretch flex-grow-0">Oberon Shaw, MCH</span>
                  <span className="font-['Inter'] not-italic font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#212529] flex-none order-1 self-stretch flex-grow-0 w-[99%]">Head of Talent Acquisition, North America</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='order-[0] flex flex-none grow flex-col items-start gap-15 rounded-lg bg-[#4F9CF9] px-10 py-15 '>
              {/* Review Section */}
              <div className='order-[0] box-border flex flex-none grow-0 flex-col items-start gap-8 self-stretch px-0 pt-0 pb-10 border-b border-b-white'>
                <img loading='lazy' src="../White Quote.svg" alt="Double Inverted Comma" />
                {/* Review */}
                <p className="order-1 h-22.5 w-96 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-7.5 font-normal tracking-[-0.02em] text-white not-italic">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
              </div>
              {/* Reviewer Details */}
              <div className='order-1 flex flex-none grow-0 flex-row items-end gap-10.5 p-0'>
                <img loading='lazy' className='h-[95px] flex-none order-none flex-grow-0' src="../testimonial-img-2.jpg" alt="Reviewer Picture" />
                <div className='flex flex-col items-start p-0 gap-[15px] flex-none order-1 self-stretch flex-grow'>
                  <span className="font-['Inter'] not-italic font-semibold text-[24px] leading-[36px] text-[#043873] flex-none order-none self-stretch flex-grow-0">Oberon Shaw, MCH</span>
                  <span className="font-['Inter'] not-italic font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#ffffff] flex-none order-1 self-stretch flex-grow-0 w-[99%]">Head of Talent Acquisition, North America</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='order-[0] flex flex-none grow flex-col items-start gap-15 rounded-lg bg-[#4F9CF9] px-10 py-15 '>
              {/* Review Section */}
              <div className='order-[0] box-border flex flex-none grow-0 flex-col items-start gap-8 self-stretch px-0 pt-0 pb-10 border-b border-b-white'>
                <img loading='lazy' src="../White Quote.svg" alt="Double Inverted Comma" />
                {/* Review */}
                <p className="order-1 h-22.5 w-96 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-7.5 font-normal tracking-[-0.02em] text-white not-italic">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
              </div>
              {/* Reviewer Details */}
              <div className='order-1 flex flex-none grow-0 flex-row items-end gap-10.5 p-0'>
                <img loading='lazy' className='h-[95px] flex-none order-none flex-grow-0' src="../testimonial-img-3.jpg" alt="Reviewer Picture" />
                <div className='flex flex-col items-start p-0 gap-[15px] flex-none order-1 self-stretch flex-grow'>
                  <span className="font-['Inter'] not-italic font-semibold text-[24px] leading-[36px] text-[#043873] flex-none order-none self-stretch flex-grow-0">Oberon Shaw, MCH</span>
                  <span className="font-['Inter'] not-italic font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#ffffff] flex-none order-1 self-stretch flex-grow-0 w-[99%]">Head of Talent Acquisition, North America</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='order-[0] flex flex-none grow flex-col items-start gap-15 rounded-lg bg-white px-10 py-15 shadow-[15px_10px_50px_rgba(0,_0,_0,_0.1)]'>
              {/* Review Section */}
              <div className='order-[0] box-border flex flex-none grow-0 flex-col items-start gap-8 self-stretch px-0 pt-0 pb-10 border-b border-b-neutral-800'>
                <img loading='lazy' src="../Blue Quote.svg" alt="Double Inverted Comma" />
                {/* Review */}
                <p className="order-1 h-22.5 w-96 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-7.5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
              </div>
              {/* Reviewer Details */}
              <div className='order-1 flex flex-none grow-0 flex-row gap-10.5 p-0'>
                <img loading='lazy' className='h-[95px] flex-none order-none flex-grow-0' src="../testimonial-img-1.jpg" alt="Reviewer Picture" />
                <div className='flex flex-col items-start p-0 gap-[15px] flex-none order-1 self-stretch flex-grow'>
                  <span className="font-['Inter'] not-italic font-semibold text-[24px] leading-[36px] text-[#212529] flex-none order-none self-stretch flex-grow-0">Oberon Shaw, MCH</span>
                  <span className="font-['Inter'] not-italic font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#212529] flex-none order-1 self-stretch flex-grow-0 w-[99%]">Head of Talent Acquisition, North America</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='order-[0] flex flex-none grow flex-col items-start gap-15 rounded-lg bg-[#4F9CF9] px-10 py-15 '>
              {/* Review Section */}
              <div className='order-[0] box-border flex flex-none grow-0 flex-col items-start gap-8 self-stretch px-0 pt-0 pb-10 border-b border-b-white'>
                <img loading='lazy' src="../White Quote.svg" alt="Double Inverted Comma" />
                {/* Review */}
                <p className="order-1 h-22.5 w-96 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-7.5 font-normal tracking-[-0.02em] text-white not-italic">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
              </div>
              {/* Reviewer Details */}
              <div className='order-1 flex flex-none grow-0 flex-row items-end gap-10.5 p-0'>
                <img loading='lazy' className='h-[95px] flex-none order-none flex-grow-0' src="../testimonial-img-2.jpg" alt="Reviewer Picture" />
                <div className='flex flex-col items-start p-0 gap-[15px] flex-none order-1 self-stretch flex-grow'>
                  <span className="font-['Inter'] not-italic font-semibold text-[24px] leading-[36px] text-[#043873] flex-none order-none self-stretch flex-grow-0">Oberon Shaw, MCH</span>
                  <span className="font-['Inter'] not-italic font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#ffffff] flex-none order-1 self-stretch flex-grow-0 w-[99%]">Head of Talent Acquisition, North America</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='order-[0] flex flex-none grow flex-col items-start gap-15 rounded-lg bg-[#4F9CF9] px-10 py-15 '>
              {/* Review Section */}
              <div className='order-[0] box-border flex flex-none grow-0 flex-col items-start gap-8 self-stretch px-0 pt-0 pb-10 border-b border-b-white'>
                <img loading='lazy' src="../White Quote.svg" alt="Double Inverted Comma" />
                {/* Review */}
                <p className="order-1 h-22.5 w-96 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-7.5 font-normal tracking-[-0.02em] text-white not-italic">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
              </div>
              {/* Reviewer Details */}
              <div className='order-1 flex flex-none grow-0 flex-row items-end gap-10.5 p-0'>
                <img loading='lazy' className='h-[95px] flex-none order-none flex-grow-0' src="../testimonial-img-3.jpg" alt="Reviewer Picture" />
                <div className='flex flex-col items-start p-0 gap-[15px] flex-none order-1 self-stretch flex-grow'>
                  <span className="font-['Inter'] not-italic font-semibold text-[24px] leading-[36px] text-[#043873] flex-none order-none self-stretch flex-grow-0">Oberon Shaw, MCH</span>
                  <span className="font-['Inter'] not-italic font-normal text-[16px] leading-[20px] tracking-[-0.02em] text-[#ffffff] flex-none order-1 self-stretch flex-grow-0 w-[99%]">Head of Talent Acquisition, North America</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section >
  );
}
