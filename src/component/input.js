import "../styles/input.css"

const MyInput = ({type = "text",text})=>{
    return (
        <>
                <div className="input-box">
                    <input required type={type} />
                    <label>{text}</label>
                </div>
        </>  
    );
}
export default MyInput