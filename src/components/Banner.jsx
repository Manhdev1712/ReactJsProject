import banner from "../assets/banner.png"
const Banner =()=>{
    return(
        <div >
            <img src={banner} style={{width:'100%',height:'550px',objectFit:"cover"}} />
        </div>
    )
}
export default Banner;