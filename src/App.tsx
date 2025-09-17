import { Admin } from "react-admin";

import { dataProvider } from "./app/DataProvider";
import { authProvider } from "./app/AuthProvider";

const App = () => (
  <Admin dataProvider={dataProvider} authProvider={authProvider}></Admin>
);

export default App;
