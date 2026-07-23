import { AppBar, Button, Container, Stack, Toolbar } from "@mui/material";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Albums", to: "/albums" },
  { label: "Artists", to: "/artists" },
];

export function Navbar() {
  return (
    <AppBar position="sticky" color="inherit" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar>
          <Stack direction="row" spacing={2} sx={{ flexGrow: 1 }}>
            {navItems.map((item) => {
              const isActive =
                item.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.to);

              return (
                <Button
                  key={item.to}
                  color="inherit"
                  href={item.to}
                  sx={{ textDecoration: isActive ? "underline" : "none" }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
