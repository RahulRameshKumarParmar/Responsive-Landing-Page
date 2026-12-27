export default function PricingSection() {
    return (
        <section className='relative py-[140px]'>
            <div className='w-full flex flex-col items-center  max-w-[1480px] mx-auto'>
                <div className="relative w-fit flex flex-col justify-center  items-center w-full">

                    <h1 className='not-italic font-bold text-[72px] leading-[87px] tracking-[-0.02em] text-[#212529] order-none self-stretch flex-grow-0 relative z-1 text-center'>Choose Your Plan</h1>

                    <img loading='lazy' className="absolute top-17 right-115 z-0" src="../small yellow uynderline.svg" alt="underline design" />

                    <p className='relative z-1 not-italic font-normal text-[18px] leading-[30px] text-[#212529] order-1 self-stretch flex-grow-0 mt-6 mb-[60px] w-[60%] text-center mx-auto'>Whether you want to get organized, keep your personal life on track, or boost workplace productivity, Evernote has the right plan for you.
                    </p>
                </div>

                {/* Pricing Box */}
                <div className="order-1 flex items-center justify-center gap-8 p-0">
                    {/* Card 1 */}
                    <div className="order-0 box-border flex h-158.5 w-md flex-none grow flex-col items-start justify-center gap-6.25 rounded-lg border border-amber-200 bg-white px-11 py-10">
                        {/* Price Details */}
                        <div className="order-0 flex flex-none grow-0 flex-col items-start gap-6.25 self-stretch p-0">
                            <span className="order-0 flex-none grow-0 self-stretch font-['Inter'] text-2xl leading-9 font-semibold text-neutral-800 not-italic">Free</span>
                            <h3 className="order-1 flex-none grow-0 self-stretch font-['Inter'] text-4xl leading-11 font-bold tracking-[-0.02em] text-neutral-800 not-italic">$0</h3>
                            <p className="order-2 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-5.75 font-medium tracking-[-0.02em] text-neutral-800 not-italic">Capture ideas and find them quickly</p>
                        </div>

                        {/* Bullet Points */}
                        <div className="order-1 flex flex-none grow-0 flex-col items-start gap-7 self-stretch p-0">
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 flex-none grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Sync unlimited devices</span>
                            </div>
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 flex-none grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">10 GB monthly uploads</span>
                            </div>
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 flex-none grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">200 MB max. note size</span>
                            </div>
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Customize Home dashboard and access extra widgets</span>
                            </div>
                            <div className="order-0 flex grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 flex-none grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Connect primary Google Calendar account</span>
                            </div>
                            <div className="order-0 flex grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Add due dates, reminders, and notifications to your tasks</span>
                            </div>
                        </div>

                        <button className="order-2 box-border flex flex-none grow-0 flex-row items-center justify-center rounded-lg border border-amber-200 bg-white px-10 py-4 font-['Inter'] text-base leading-4.75 font-medium tracking-[-0.02em] text-neutral-800 not-italic cursor-pointer hover:bg-amber-50">Get Started</button>
                    </div>

                    {/* Card 2 */}
                    <div className="flex flex-col items-start justify-center gap-6.25 rounded-lg bg-[#043873] px-11 py-20 shadow-[0px_4px_50px_rgba(0,_0,_0,_0.08)]">
                        {/* Price Details */}
                        <div className="order-0 flex flex-none grow-0 flex-col items-start gap-6.25 self-stretch p-0">
                            <span className="font-['Inter'] text-2xl leading-9 font-semibold text-white not-italic">Personal</span>
                            <h3 className="font-['Inter'] text-4xl leading-11 font-bold tracking-[-0.02em] text-amber-200 not-italic">$11.99</h3>
                            <p className="font-['Inter'] text-lg leading-5.75 font-medium tracking-[-0.02em] text-white not-italic">Keep home and family on track</p>
                        </div>

                        {/* Bullet Points */}
                        <div className="flex flex-none grow-0 flex-col items-start gap-7 self-stretch p-0">
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Yellow-correct-icon.svg" alt="Bullet Points Icon" />
                                <span className="font-['Inter'] text-lg leading-5.75 font-medium tracking-[-0.02em] text-white">Sync unlimited devices</span>
                            </div>
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Yellow-correct-icon.svg" alt="Bullet Points Icon" />
                                <span className="font-['Inter'] text-lg leading-5.75 font-medium tracking-[-0.02em] text-white">10 GB monthly uploads</span>
                            </div>
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Yellow-correct-icon.svg" alt="Bullet Points Icon" />
                                <span className="font-['Inter'] text-lg leading-5.75 font-medium tracking-[-0.02em] text-white">200 MB max. note size</span>
                            </div>
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Yellow-correct-icon.svg" alt="Bullet Points Icon" />
                                <span className="font-['Inter'] text-lg leading-5.75 font-medium tracking-[-0.02em] text-white">Customize Home dashboard and access extra widgets</span>
                            </div>
                            <div className="order-0 flex grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Yellow-correct-icon.svg" alt="Bullet Points Icon" />
                                <span className="font-['Inter'] text-lg leading-5.75 font-medium tracking-[-0.02em] text-white">Connect primary Google Calendar account</span>
                            </div>
                            <div className="flex grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="h-5 w-5 flex-none grow-0" src="../Yellow-correct-icon.svg" alt="Bullet Points Icon" />
                                <span className="font-['Inter'] text-lg leading-5.75 font-medium tracking-[-0.02em] text-white">Add due dates, reminders, and notifications to your tasks</span>
                            </div>
                        </div>

                        <button className="flex flex-row items-center justify-center rounded-lg bg-blue-400 px-10 py-4 font-['Inter'] text-base leading-4.75 font-medium tracking-[-0.02em] text-white cursor-pointer hover:bg-blue-300">Get Started</button>
                    </div>

                    {/* Card 3 */}
                    <div className="order-0 box-border flex h-158.5 w-md flex-none grow flex-col items-start justify-center gap-6.25 rounded-lg border border-amber-200 bg-white px-11 py-10">
                        {/* Price Details */}
                        <div className="order-0 flex flex-none grow-0 flex-col items-start gap-6.25 self-stretch p-0">
                            <span className="order-0 flex-none grow-0 self-stretch font-['Inter'] text-2xl leading-9 font-semibold text-neutral-800 not-italic">Organization</span>
                            <h3 className="order-1 flex-none grow-0 self-stretch font-['Inter'] text-4xl leading-11 font-bold tracking-[-0.02em] text-neutral-800 not-italic">$49.99</h3>
                            <p className="order-2 flex-none grow-0 self-stretch font-['Inter'] text-lg leading-5.75 font-medium tracking-[-0.02em] text-neutral-800 not-italic">Capture ideas and find them quickly</p>
                        </div>

                        {/* Bullet Points */}
                        <div className="order-1 flex flex-none grow-0 flex-col items-start gap-7 self-stretch p-0">
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 flex-none grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Sync unlimited devices</span>
                            </div>
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 flex-none grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">10 GB monthly uploads</span>
                            </div>
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 flex-none grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">200 MB max. note size</span>
                            </div>
                            <div className="order-0 flex flex-none grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Customize Home dashboard and access extra widgets</span>
                            </div>
                            <div className="order-0 flex grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 flex-none grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Connect primary Google Calendar account</span>
                            </div>
                            <div className="order-0 flex grow-0 flex-row items-center gap-4.75 self-stretch p-0">
                                <img className="order-[0] h-5 w-5 flex-none grow-0" src="../Black correct icon.svg" alt="Bullet Points Icon" />
                                <span className="order-1 grow font-['Inter'] text-base leading-5 font-normal tracking-[-0.02em] text-neutral-800 not-italic">Add due dates, reminders, and notifications to your tasks</span>
                            </div>
                        </div>

                        <button className="order-2 box-border flex flex-none grow-0 flex-row items-center justify-center rounded-lg border border-amber-200 bg-white px-10 py-4 font-['Inter'] text-base leading-4.75 font-medium tracking-[-0.02em] text-neutral-800 not-italic cursor-pointer hover:bg-amber-50">Get Started</button>
                    </div>
                </div>
            </div>
        </section>
    )
}
