export default function HeroBanner() {
    return (
        <div
            className="relative h-[415px] md:h-[628px] w-full overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: `url(/hero.png)` }}
        >
            <div className="absolute inset-0 bg-black/40" />

            <div className="relative flex flex-col h-full items-start justify-end p-6 text-[36px] leading-9 text-white max-w-[620px]">
                <p className="text-[16px] mb-8">WORK</p>
                <p>
                    A selection of projects that <span className="font-bold"> pioneer tech </span> and <span className="font-bold"> marketing </span> to help brands stay ahead.
                </p>
            </div>
        </div>
    );
}