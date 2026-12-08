export default function Header() {
    return (
        <header className='bg-[#043873] h-24 relative sticky top-0 z-999'>
            <nav className='max-w-[1480px] mx-auto flex items-center justify-between h-24'>
                {/* Brand Logo */}
                <div><a href="#"><img src="../Logo.svg" alt="brand logo" /></a></div>
                <div className='flex items-center gap-15'>
                    <ul className='flex gap-8 items-center'>
                        <li className='inline-flex gap-2.5 items-center h-[23px] font-["DM_Sans"] not-italic font-medium text-[18px] leading-[23px] order-none grow-0 text-white after:content-[""] after:bg-[url("../DownArrow.svg")] after:h-[24px] after:w-[29px] after:bg-no-repeat after:bg-center'>Products</li>

                        <li className='inline-flex gap-2.5 items-center h-[23px] font-["DM_Sans"] not-italic font-medium text-[18px] leading-[23px] order-none grow-0 text-white after:content-[""] after:bg-[url("../DownArrow.svg")] after:h-[24px] after:w-[29px] after:bg-no-repeat after:bg-center'>Solutions</li>

                        <li className='inline-flex gap-2.5 items-center h-[23px] font-["DM_Sans"] not-italic font-medium text-[18px] leading-[23px] order-none grow-0 text-white after:content-[""] after:bg-[url("../DownArrow.svg")] after:h-[24px] after:w-[29px] after:bg-no-repeat after:bg-center'>Resources</li>

                        <li className='inline-flex gap-2.5 items-center h-[23px] font-["DM_Sans"] not-italic font-medium text-[18px] leading-[23px] order-none grow-0 text-white after:content-[""] after:bg-[url("../DownArrow.svg")] after:h-[24px] after:w-[29px] after:bg-no-repeat after:bg-center'>Pricing</li>
                    </ul>

                    <div className='flex items-center gap-6'>
                        <button className='flex-row justify-center items-center px-[40px] py-[16px] gap-[10px] h-[60px] bg-[#FFE492] rounded-[8px] order-none flex-grow-0 h-[23px] not-italic font-["Inter"] font-medium text-[18px] leading-[23px] text-[#043873]'>Login</button>

                        <button className='inline-flex justify-center items-center px-[24px] py-[16px] gap-[10px] h-[60px] bg-[#4F9CF9] rounded-[8px] order-1 flex-grow-0 not-italic font-["Inter"] font-medium text-[18px] leading-[23px] text-white after:content-[""] after:bg-[url("../right-arrow.svg")] after:bg-no-repeat after:w-2.5 after:h-2.5'>Try Whitepace free</button>
                    </div>
                </div>
            </nav>
        </header>
    )
}
