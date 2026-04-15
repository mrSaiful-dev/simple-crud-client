import React, { use } from 'react';
import { useState } from 'react';

const Users = ({usersPromise}) => {
    
    const initialsUsers = use(usersPromise);
    console.log(initialsUsers)
    const [users, setUsers] = useState(initialsUsers);



    const handleDeleteUser = (id) => {
            console.log('delete user ', id)
            fetch(`http://localhost:3000/users/${id}`,{
                method: 'DELETE'
            })
            .then(res => res.json())
            .then(data => {
                console.log(
                    'after delete ', data
                );
                if(data.deletedCount){
                    alert('deleted data successfully');
                    const remaining = users.filter(user => user._id !==id)
                    setUsers(remaining)
                }
            })
    }





    const handleAddUser = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const newUser = {name, email};
        console.log(newUser);

        
        

        // create user in the database 
       fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: {
            'content-type': 'application/json'

        },
        body: JSON.stringify(newUser)

       })
       .then(res => res.json())
       .then(data => {
            console.log('data creating user in the db' , data )
            if(data.insertedId){
                newUser._id = data.insertedId

                const newUsers = [...users, newUser];
                setUsers(newUsers);

                alert('userid added successfully')
            }
            e.target.reset();
       })

    }

   
    return (
        <div>
            <div>

                <h1>this is user form </h1>
                <h3>users: {users.length} </h3>
                <form onSubmit={handleAddUser}>
                    <input type="text" name="name" id="" />
                    <br />
                    <input type="email" name="email" id="" />
                    <br />
                    <input type="submit" value="submit" />

                </form>


                <p>..................</p>
                <div>
                   
                    {
                        users.map(user => <p id={user._id}>{user.name} : {user.email} 
                        <button onClick={() => handleDeleteUser(user._id)

                        }> x </button>
                        </p>)
                    }

                </div>
            </div>
        </div>
    );
};

export default Users;


