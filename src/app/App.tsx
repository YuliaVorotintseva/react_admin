import { Admin, Resource } from "react-admin";

import { dataProvider } from "./providers/DataProvider";
import { authProvider } from "./providers/AuthProvider";
import { LoginPage } from "../pages/login/ui/LoginPage";
import { MainLayout } from "../layouts/MainLayout/ui/MainLayout";
import {
  DepartmentCreator,
  DepartmentEditor,
  DepartmentList,
} from "../pages/departments";
import { RoleCreator, RoleEditor, RoleList } from "../pages/roles";
import { UserCreator, UserEditor, UserList } from "../pages/users";

const App = () => (
  <Admin
    layout={MainLayout}
    dataProvider={dataProvider}
    authProvider={authProvider}
    loginPage={LoginPage}
  >
    <Resource
      name="departments"
      list={DepartmentList}
      create={DepartmentCreator}
      edit={DepartmentEditor}
    />
    <Resource
      name="roles"
      list={RoleList}
      create={RoleCreator}
      edit={RoleEditor}
    />
    <Resource
      name="users"
      list={UserList}
      create={UserCreator}
      edit={UserEditor}
    />
  </Admin>
);

export default App;
