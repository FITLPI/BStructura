import { SearchPanel } from "./widgets/SearchPanel";
import { Provider } from "react-redux";
import { store } from "./shared/store";

const App = () => {
  return (
    <>
      <Provider store={store}>
        <SearchPanel />
      </Provider>
    </>
  );
};

export default App;
