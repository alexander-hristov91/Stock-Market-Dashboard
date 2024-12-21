import { Outlet } from "react-router-dom"
import Header from "../../components/Header/Header"
import { ContainerBox, PageContainer } from "../../theme"

/**
 * Designed to structure the application layout
 */
function Container() {
    return (
        <ContainerBox>
            <Header />
            <PageContainer>
                <Outlet />
            </PageContainer>
        </ContainerBox>
    )
}

export default Container
