import { AppBar, Toolbar, Typography, Box } from '@mui/material';

const FIXED_HEIGHT = 64;

export default function CustomAppHeader() {
  return (
    <>
      {/* Fixed AppBar */}
      <AppBar position="fixed">
        <Toolbar>
          <Typography variant="h6">Fixed AppBar</Typography>
        </Toolbar>
      </AppBar>

      {/* Spacer */}
      <Toolbar />
      <br />

      {/* FULL-WIDTH STICKY WRAPPER */}
      <Box
        sx={{
          position: 'fixed',
          top: FIXED_HEIGHT,
          zIndex: (theme) => theme.zIndex.appBar,
          width: '100vw',
          left: 0,
          right: 0,
        }}
      >
        <AppBar position="static" elevation={1}>
          <Toolbar>
            <Typography variant="h6">Sticky AppBar</Typography>
          </Toolbar>
        </AppBar>
      </Box>

      {/* Content */}
      <Box sx={{ p: 2 }}>
        {Array.from({ length: 50 }).map((_, i) => (
          <Typography key={i}>Content {i + 1}</Typography>
        ))}
      </Box>
    </>
  );
}
