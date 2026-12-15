import type { ReactNode } from "react";

interface PageContainerProps {
    children: ReactNode;
}

function PageContainer({ children }: PageContainerProps){
    return(
        <div className="min-h-screen bg-slate-50">
            {children}
        </div>
    )
}

export default PageContainer;