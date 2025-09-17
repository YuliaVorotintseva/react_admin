import { Admin } from "react-admin";

import dataProvider from "./app/DataProvider";

const App = () => <Admin dataProvider={dataProvider}></Admin>;

export default App;
