import "./App.css";
import WiniProvider, { Outlet, Route } from "wini-web-components";
import ConfigApi from "./config/configApi";
import Home from "./pages/Home";
import Header from "./components/Header";
import myCart from "./pages/myCart"

function App() {
  return (
    <WiniProvider pid={ConfigApi.pid} url={ConfigApi.url} imgUrlId={ConfigApi.imgUrl}>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/myCart" element={<myCart/>} />
      </Route>
    </WiniProvider>
  );
}

const Layout = () => {
  return (
    <div className="col">
      <Header />
    </div>
  );
};
export default App;
