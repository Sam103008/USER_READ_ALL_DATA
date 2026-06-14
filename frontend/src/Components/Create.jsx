import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Create = () => {
    const [email, setEmail] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const header = { "Access-Control-Allow-Origin": "*" }
    const history = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('clicked');
        axios.post(
            'http://localhost:5000/createuser',
            {
                email: email,
                username: username,
                password: password,
                header,
            }
        )
            .then(() => {
                history('/readall');
            });
    };



    return (
        <>
            <div className="container w-80 border-dark p-3 border mt-5 p-4 rounded-3 color: #000000">
                <div className="d-flex justify-content-between align-items-center ">
                    <h2 className="text-center">Create User</h2>
                    <Link to="/readall">
                        <button type="button" class="btn btn-primary mb-3" >Show Data</button>
                    </Link>
                </div>
                <form>
                    <div className="mb-3">
                        <label htmlFor="exampleInputEmail1" className="form-label">Email</label>
                        <input type="email" className="form-control" aria-describedby="emailHelp" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleInputPassword1" className="form-label">UserName</label>
                        <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                        <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>


                    <button type="submit" className="btn btn-primary" onClick={handleSubmit}>Submit</button>
                </form>
            </div>
        </>
    )
}

export default Create