import { Button, TextField, Winicon } from "wini-web-components";
import Logo from "../assets/Logo.png"

const Header=()=>{
    return(
        <div className="row header" style={{justifyContent:'space-around',flex:'1'}}>
            <img src={Logo}/>
            <TextField placeholder="Tìm kiếm tại đây" prefix={<Winicon src="outline/education/research"/>}  style={{width:'650px',height:'40px'}} />
            <div className="row" style={{gap:'50px'}}>
                <div className="row" style={{gap:'20px'}}>
                <div className="heading-7">Trang chủ</div>
                <div className="heading-7">Giới thiệu</div>
                <div className="heading-7">Sản Phẩm</div>
                <div className="heading-7">Bảng Giá</div>
                <div className="heading-7">Khuyến Mãi</div>
                <div className="heading-7">Tin Tức</div>
                <div className="heading-7">Liên Hệ</div>
            </div>
            <Winicon color="red" src="color/shopping/cart-remove-9"  style={{width:'50px',height:'50px'}} />
            </div>
        </div>
    )
}
export default Header;