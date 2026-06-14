import axios from "axios"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom";


const Readall = () => {

    const [data, setData] = useState([]);

    function getData() {
        axios.get('http://localhost:5000/readuser/')
            .then((res) => {
                console.log(res.data);
                setData(res.data);
            });

    }

    function deleteData(id) {
        axios.delete(`http://localhost:5000/deleteuser/${id}`)
            .then(() => {
                getData();
            });
    }

    const setToLocalStorage = (id, email, username, password) => {
        localStorage.setItem('userId', id);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userUsername', username);
        localStorage.setItem('userPassword', password);
    };

    useEffect(() => {
        getData();
    }, [data]);

    return (
        <>
            <div className="container w-80 border-dark p-3 border mt-5 p-4 rounded-3 color: #000000">
                <div className="d-flex justify-content-between align-items-center ">
                    <h2 className="text-center">Create User</h2>
                    <Link to="/create">
                        <button type="button" class="btn btn-primary mb-3" >Create</button>
                    </Link>
                </div>
                <table class="table">
                    <thead>
                        <tr>
                            <th scope="col">#ID</th>
                            <th scope="col">Email</th>
                            <th scope="col">Username</th>
                            <th scope="col">Password</th>
                            <th scope="col"></th>
                            <th scope="col"></th>
                        </tr>
                    </thead>

                    {
                        data.map((eachData) => {
                            return (
                                <>
                                    <tbody class="table-group-divider">
                                        <tr>
                                            <th scope="row">{eachData._id}</th>
                                            <td>{eachData.email}</td>
                                            <td>{eachData.username}</td>
                                            <td>{eachData.password}</td>
                                            <td>
                                                <Link to="/update">
                                                    <button type="button" class="btn btn-success" onClick={() => setToLocalStorage(eachData._id,eachData.email,eachData.username,eachData.password)} >Edit</button>
                                                </Link>
                                            </td>
                                            <td>
                                                <button type="button" class="btn btn-danger" onClick={() => deleteData(eachData._id)}>Delete</button>
                                            </td>

                                        </tr>

                                    </tbody>

                                </>
                            );
                        })}

                </table>
            </div>

        </>
    )
}

export default Readall