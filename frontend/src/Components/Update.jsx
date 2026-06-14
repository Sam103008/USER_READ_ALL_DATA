import { useState, useEffect } from "react"
import { Link } from "react-router-dom";
import axios from "axios"
import { useNavigate } from "react-router-dom";

const Update = () => {
    const [id, setId] = useState("")
    const [email, setEmail] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate();
    useEffect(() => {
        setId(localStorage.getItem('userId'));
        setEmail(localStorage.getItem('userEmail'));
        setUsername(localStorage.getItem('userUsername'));
        setPassword(localStorage.getItem('userPassword'));
    }, []);

    const handleUpdate = (e) => {
        e.preventDefault();
        console.log('clicked');
        axios.put(
            `http://localhost:5000/updateuser/${id}`,
            {
                email: email,
                username: username,
                password: password,
            }
        )
            .then(() => {
                navigate('/readall');
            });
    };



    return (
        <>
            <div className="container w-80 border-dark p-3 border mt-5 p-4 rounded-3 color: #000000">
                <div className="d-flex justify-content-between align-items-center ">
                    <h2 className="text-center">Update User</h2>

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

                    <div className="d-flex gap-2">
                        <button type="submit" className="btn btn-primary" onClick={handleUpdate}>Update</button>
                        <Link to="/readall">
                            <button type="button" class="btn btn-primary" >Back</button>
                        </Link>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Update