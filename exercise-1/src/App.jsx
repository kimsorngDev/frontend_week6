import pnLogo from "./assets/pn-logo.png";
import Header from "./components/Header";
import Score from "./components/Score";
import {ENGLISH_RESULTS, HTML_RESULTS, JAVA_RESULTS, PYTHON_RESULTS} from "./data";

function App() {
  return (
    <>
    <Header />
    
     

      <main className="scores-container">
        <Score courseName="HTML "  courseResults={HTML_RESULTS} />
         <Score courseName="JAVA "  courseResults={JAVA_RESULTS} />
          <Score courseName="PYTHON "  courseResults={PYTHON_RESULTS} />
           <Score courseName="ENGLISH "  courseResults={ENGLISH_RESULTS} />
        <div className="scores">
          <h1>Fake Course</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>First name 1 </td>
                <td>Last name 1 </td>
                <td>55</td>
              </tr>
              <tr>
                <td>First name 2 </td>
                <td>Last name 2 </td>
                <td>45</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}

export default App;
