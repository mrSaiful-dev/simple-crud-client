import React from 'react';

const Users = () => {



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
            console.log(data )
       })

    }

   
    return (
        <div>
            <div>

                <h1>this is user form </h1>
                <form onSubmit={handleAddUser}>
                    <input type="text" name="name" id="" />
                    <br />
                    <input type="email" name="email" id="" />
                    <br />
                    <input type="submit" value="submit" />

                </form>
            </div>
        </div>
    );
};

export default Users;


