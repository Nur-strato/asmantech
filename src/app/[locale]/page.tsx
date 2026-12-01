import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { Work } from "@/components/home/work";
import { Process } from "@/components/home/process";
import { Guarantees } from "@/components/home/guarantees";
import { ContactCta } from "@/components/home/contact-cta";
import { TrustedBy } from "@/components/sections/trusted-by";
import { Footer } from "@/components/sections/footer";

// Главная: первый экран → клиенты → услуги → проекты → процесс → гарантии → контакты
export default function Home() {
    return (
        <main className="home w-full overflow-x-clip pb-0">
            <Hero />
            <div className="mt-16 sm:mt-20">
                <TrustedBy />
            </div>
            <div className="mt-16 space-y-8 sm:mt-24 sm:space-y-12 lg:space-y-16">
                <Services />
                <Work />
                <Process />
                <Guarantees />
                <ContactCta />
            </div>
            <div className="mt-20 sm:mt-28">
                <Footer />
            </div>
        </main>
    );
}
