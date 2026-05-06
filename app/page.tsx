
import MyTitle from "@/components/title";

export default function Home() {
  return ( <>

<MyTitle props={{ title: "Home Page" }}/>
  
  <div style={{ minHeight: "85vh", display: "flex", flexDirection: "column" }}>
      
      <br />
     
      <br />

      <br />
      {/* MAIN */}
      <div >
        <h1 style={{ textAlign: "center" }}>
          <b>Welcome to our Landing Page</b>
          </h1>
        <h3 style={{ textAlign: "center" }}>
          <b>This is our group project</b>
          </h3>

      </div>

    </div>
  
  </>
    
    
  );
}