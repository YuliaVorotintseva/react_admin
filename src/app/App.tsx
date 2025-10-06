import { Admin, Resource } from "react-admin";

import { dataProvider } from "./providers/DataProvider";
import { authProvider } from "./providers/AuthProvider";
import { DepartmentList } from "../entities/departments/ui/DepartmentList";
import { DepartmentCreator } from "../entities/departments/ui/DepartmentCreator";
import { DepartmentEditor } from "../entities/departments/ui/DepartmentEditor";
import { LoginPage } from "../pages/login/ui/LoginPage";
import { RoleList } from "../entities/roles/ui/RoleList";
import { RoleCreator } from "../entities/roles/ui/RoleCreator";
import { RoleEditor } from "../entities/roles/ui/RoleEditor";
import { MainLayout } from "../layouts/MainLayout/ui/MainLayout";
import { UserList } from "../entities/users/ui/UserList";
import { UserCreator } from "../entities/users/ui/UserCreator";
import { UserEditor } from "../entities/users/ui/UserEditor";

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
