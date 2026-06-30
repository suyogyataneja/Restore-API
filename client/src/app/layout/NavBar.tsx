import { DarkMode } from "@mui/icons-material";
import LightMode from "@mui/icons-material/LightMode";
import { AppBar, IconButton,Toolbar, Typography } from "@mui/material";


type Props={
    dark:boolean
    toggleDark:() =>void
}
export default function NavBar({dark,toggleDark}:Props) {
    // const darkMode = false;
  return (
    <AppBar position="fixed">
        <Toolbar>

            <Typography variant="h6">RE-STORE</Typography>
            {/* <Switch checked={dark} onChange={() => setMode(!dark)}/> */}
            <IconButton onClick={toggleDark}>
                {dark ? <DarkMode /> : <LightMode sx ={{color:'yellow'}}/>}
            </IconButton>
        </Toolbar>

    </AppBar>
  )
}