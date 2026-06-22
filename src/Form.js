import Button from "./Button";
const Form=({reqType,setReqType}) =>
{
    return(
        <form onSumbit={(e) => e.preventDefault()}>
            <Button
              buttonType="users"
              reqType={reqType}
              setReqType={setReqType}
              />
              <Button
              buttonType="posts"
              reqType={reqType}
              setReqType={setReqType}
              /><Button
              buttonType="comments"
              reqType={reqType}
              setReqType={setReqType}
              />

        </form>
    )
}
export default Form