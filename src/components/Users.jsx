import React, { use, useState } from 'react';

const Users = ({ usersPromise }) => {
    const initialUsers = use(usersPromise)
    
    const [users, setUsers] = useState(initialUsers)

    const handleAddUser = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name, email);
        const newUser = { name, email }

        // send data to the server
        fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })
            .then(res => res.json())
            .then(data => {
                console.log('After post', data)
                const newUsers = [...users, data]
                setUsers(newUsers);
                e.target.reset();
            })
    }
    return (
        <div>

            <div>
                <h3>Add a user</h3>
                <form onSubmit={handleAddUser}>
                    <input type="text" name='name' className='border-2 rounded-md mb-2' />
                    <br />
                    <input type="email" name="email" id="" className='border-2  rounded-md mb-2' />
                    <br />

                    <button className='btn '>Add user</button>
                </form>
            </div>
            <div>
                {
                    users.map(user => <p key={user.id}>Name: {user.name} Email: {user.email} </p>)
                }
            </div>
        </div>
    );
};

export default Users;