import Allservice from "@/components/allservice";
import TopView from "@/components/TopView";

export default function page() {

    return (
        <div>
            {/* topview */}
            <TopView title="All Service" subtitle="Mange all service and delivery categories" className="font-semibold text-lg"/>

            {/* ALL view */}
            <Allservice />
        </div>
    )
}
