import { Admin, Resource } from "react-admin";

import { dataProvider } from "./app/DataProvider";
import { authProvider } from "./app/AuthProvider";
import { DepartmentList } from "./entities/departments/ui/DepartmentList";
import { DepartmentCreator } from "./entities/departments/ui/DepartmentCreator";
import { DepartmentEditor } from "./entities/departments/ui/DepartmentEditor";

const App = () => (
  <Admin dataProvider={dataProvider} authProvider={authProvider}>
    <Resource
      name="departments"
      list={DepartmentList}
      create={DepartmentCreator}
      edit={DepartmentEditor}
    />
  </Admin>
);

export default App;
