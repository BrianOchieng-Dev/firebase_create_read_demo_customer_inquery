// ReadData.jsx
import React, { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import Nav from "../components/Nav";
import '../styles/Admin.css';
const Admin = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "customers")); // 'users' = your collection
        const usersList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setUsers(usersList); // Update state with fetched data
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <>
    <Nav/>
    <div className="list-a">
      <h2>Users List</h2>
      <div className="table-wrapper">
     <table>
        <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Message</th>
            <th>Time</th>
        </tr>

        <tbody>
           {users.map(user => (
            <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.message}</td>
                <td>{user.createdAt?.toDate().toString()}</td>
            </tr>
           ))}
        </tbody>
     </table>
     </div>
    </div>
    </>
  );
};

export default Admin;
