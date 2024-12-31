import { Outlet } from "react-router-dom"
import AppModal from "../../components/AppModal/AppModal"
import Header from "../../components/Header/Header"
import SnackbarModal from "../../components/SnackbarModal/SnackbarModal"
import { ContainerBox, PageContainer } from "../../theme"

/**
 * Designed to structure the application layout
 */
function Container() {
    return (
        <ContainerBox>
            <AppModal />
            <SnackbarModal />
            <Header />
            <PageContainer>
                <Outlet />
            </PageContainer>
        </ContainerBox>
    )
}

export default Container
