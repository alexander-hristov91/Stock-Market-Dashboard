import { Outlet } from "react-router-dom"
import Header from "../../components/Header/Header"
import { ContainerBox, PageContainer } from "../../theme"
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
