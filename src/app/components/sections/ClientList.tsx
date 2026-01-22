import Image from "next/image";

const data = ["/google.png", "/levis.png", "/netflix.png", "/spotify.png", "/patagonia.png", "/fujitsu.png", "/adyen.png", "/audi.png", "/triumph.png", "/tesla.png", "/asos.png", "/takeaway.png"]

const ClientList = () => {
    return (
        <div className="py-[92px] px-8 bg-[#121212]">
            <h2 className="text-[34px] text-white">Clients</h2>
            <p className="mt-8 text-[18px] text-white">We value a great working relationship with our clients above all else. It’s why they often come to our parties. It’s also why we’re able to challenge and inspire them to reach for the stars.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 mx-auto gap-[64px] mt-[64px]">
                {data.map((brandLogo) => (
                    <Image
                        className="mx-auto"
                        src={`/ClientList${brandLogo}`}
                        alt="Hero illustration"
                        width={171}
                        height={90}
                    />
                ))}
            </div>
        </div>
    )
}

export default ClientList;