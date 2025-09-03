// client.js
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const packageDefinition = protoLoader.loadSync('user.proto', {});
const userProto = grpc.loadPackageDefinition(packageDefinition).user;

const client = new userProto.UserService('localhost:50051', grpc.credentials.createInsecure());


const user = { id: '1', name: 'John Doe 1', email: 'john1@example.com' };

// Create User
client.CreateUser(user, (error, response) => {
   if (!error) {
        console.log('User created:', response);
    } else {
        console.error(error);
    }
});

// Read User
client.ReadUser({ id: '1' }, (error, response) => {
   if (!error) {
       console.log('Read User:', response);
   } else {
       console.error(error);
   }
});

// Update User
const updatedUser = { id: '1', name: 'John Smith', email: 'johnsmith@example.com' };
client.UpdateUser(updatedUser, (error, response) => {
   if (!error) {
       console.log('Update User:', response);
   } else {
       console.error(error);
   }
});

// Delete User
client.DeleteUser({ id: '1' }, (error, response) => {
   if (!error) {
       console.log('Delete User:', response);
   } else {
       console.error(error);
   }
});  

// List Users
client.ListUsers({}, (error, response) => {
   if (!error) {
       console.log('List Users:', response.users);
   } else {
       console.error(error);
   }
});
