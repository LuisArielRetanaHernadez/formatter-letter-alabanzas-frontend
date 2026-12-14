import { Box, Grid } from "@mui/material"


const BaseLayout = (props) => {

    return (
        <Box sx={{ flexGrow: 1 }}>
            <Grid container >

                <Grid size={12}>
                    Header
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
