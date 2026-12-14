import { Box, Grid } from "@mui/material"
import Menu from "../../components/Menu/Menu"


const BaseLayout = (props) => {

    return (
        <Box sx={{ flexGrow: 1 }}>
            <Grid container >

                <Grid size={12}>
                    <Menu />
                </Grid>

                <Grid size={12}>
                    {props.children}
                </Grid>

                <Grid size={12}>
                    Footer
                </Grid>
                
            </Grid>
        </Box>
    )
}

export default BaseLayout
