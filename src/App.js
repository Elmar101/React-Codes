import ResourceLoader from "./components/ResourceLoader";
import { UserInfo } from "./components/user-info";
import { BookInfo } from "./components/book-info";

function App() {
  return (
    <>
     <ResourceLoader resourceName="user" resourceUrl="/users/2">
      <UserInfo />
    </ResourceLoader>
    <hr/>
    <ResourceLoader resourceName="user" resourceUrl="/users/3">
      <UserInfo />
    </ResourceLoader>
     <hr/>
    <ResourceLoader resourceName="book" resourceUrl="/books/3">
      <BookInfo />
    </ResourceLoader>
    </>
  );
}

export default App;
