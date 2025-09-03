// CRUD API with gRPC in Node.js

const grpc = require('@grpc/grpc-js');;
const protoLoader = require('@grpc/proto-loader');
const _ = require('lodash');

const PROTO_PATH = './user.proto';
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {});
const userProto = grpc.loadPackageDefinition(packageDefinition).user;

let users = [];

const createUser = (call, callback) => {
    const user = call.request;
    users.push(user);
    callback(null, user);
};

const readUser = (call, callback) => {
    const user = _.find(users, { id: call.request.id });
    callback(null, user);
};

const updateUser = (call, callback) => {
    const index = _.findIndex(users, { id: call.request.id });
    if (index !== -1) {
        users[index] = call.request;
        callback(null, call.request);
    } else {
        callback({
            code: grpc.status.NOT_FOUND,
            details: "User not found"
        });
    }
};

const deleteUser = (call, callback) => {
    _.remove(users, { id: call.request.id });
    callback(null, {});
};

const listUsers = (call, callback) => {
    callback(null, { users });
};

const server = new grpc.Server();
server.addService(userProto.UserService.service, {
    createUser,
    readUser,
    updateUser,
    deleteUser,
    listUsers
});

const PORT = '50051';
server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), (error, port) => {
    console.log(`Users Server running at http://localhost:${port}`);
    //server.start();
});
