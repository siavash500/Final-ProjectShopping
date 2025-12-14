import { motion } from "framer-motion";
import "../css/Home.css"
import "./Products.jsx";
export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="container">
          

        <div className="box-image" >
          <img src="../uploads/a.png" alt="banner" />

        </div>


      </div>
      
    </motion.div>
  );
}






