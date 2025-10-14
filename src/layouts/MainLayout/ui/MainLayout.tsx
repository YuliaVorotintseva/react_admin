import { forwardRef, type FC, type ReactNode } from "react";
import { AppBar, Layout, useLogout, UserMenu } from "react-admin";
import { MenuItem, type MenuItemProps } from "@mui/material";

const LogoutButton: FC = forwardRef<HTMLLIElement, MenuItemProps>(
  (props, ref) => {
    const logout = useLogout();

    return (
      <MenuItem component="li" onClick={logout} ref={ref} {...props}>
        Logout
      </MenuItem>
    );
  },
);

const Menu: FC = () => (
  <UserMenu>
    <LogoutButton />
  </UserMenu>
);

const CustomAppBar: FC = () => <AppBar userMenu={<Menu />} />;

type MainLayoutProps = {
  children: ReactNode;
};

export const MainLayout: FC<MainLayoutProps> = ({ children }) => (
  <Layout appBar={CustomAppBar}>{children}</Layout>
);
