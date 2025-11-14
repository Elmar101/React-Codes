import DataSource from "./components/DataSource";
import { UserInfo } from "./components/user-info";
import { BookInfo } from "./components/book-info";
import axios from "axios";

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
      <DataSource resourceName="user" getData={() => getDataByUrlFromServer("/users/2")}>
        <UserInfo />
      </DataSource>
      <hr />
      <DataSource resourceName="book"getData={() => getDataByUrlFromServer("/books/2")}>
        <BookInfo />
      </DataSource>
    </>
  );
}

export default App;
