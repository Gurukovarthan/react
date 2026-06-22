const button =({buttonType,reqType,setReqType}) =>
{
    return(
        <button
         className={buttonType === reqType ? "selected" : null}
         type="button"
         onClick ={() => setReqType(buttonType)}
         >
            {buttonType}
         </button>
    )
}
export default button