import { Admin, Resource } from "react-admin";

import { dataProvider } from "./app/providers/DataProvider";
import { authProvider } from "./app/providers/AuthProvider";
import { DepartmentList } from "./entities/departments/ui/DepartmentList";
import { DepartmentCreator } from "./entities/departments/ui/DepartmentCreator";
import { DepartmentEditor } from "./entities/departments/ui/DepartmentEditor";
import { LoginPage } from "./pages/login/ui/LoginPage";

const App = () => (
  <Admin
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
  </Admin>
);

export default App;
