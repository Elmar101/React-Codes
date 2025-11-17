import DataSource from "./components/DataSource";
import { UserInfo } from "./components/user-info";
import { BookInfo } from "./components/book-info";
import axios from "axios";
import DataSourceRender from "./components/DataSourceWithRender";

const getDataByUrlFromServer = async (url) => {
  const response = await axios.get(url);
  return response.data;
}

function App() {
  return (
    <>
      <DataSource resourceName="user" getData={() => getDataByUrlFromServer("/users/2")}>
        <UserInfo />
      </DataSource>
      <hr />
      <DataSource resourceName="book"getData={() => getDataByUrlFromServer("/books/2")}>
        <BookInfo />
      </DataSource>
      <hr/>
      <DataSourceRender
        getData={() => axios.get("/users/3").then(res => res.data)}
        render={(user) => (
          <UserInfo user={user} />
        )}
      />
    </>
  );
}

export default App;
