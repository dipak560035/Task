

import Header from "./components/ui/Header";
import Home from "./home/Home";


export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      
     <Home />
      <Header />
    </div>
  );
}
