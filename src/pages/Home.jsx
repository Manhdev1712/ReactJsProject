import Banner from "../components/Banner";
import BestSellingProducts from "../components/BestSellingProducts";
function Home(){
    return(
       <div>
        <Banner/>
         <div className="col" style={{padding:'40px 150px'}} >
            <BestSellingProducts/>
        </div>
       </div>
    )
}
export default Home;