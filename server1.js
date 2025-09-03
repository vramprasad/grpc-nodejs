// gRPC Communication Between Two Node.js APIs

// server1.js
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = './service.proto';
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {});
const grpcObject = grpc.loadPackageDefinition(packageDefinition);
const service = grpcObject.service;

const server = new grpc.Server();

const getResponse = (call, callback) => {
    callback(null, { message: 'Hello from Server 1!' });
};

server.addService(service.Service1.service, { getResponse: getResponse });

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), (error, port) => {
    console.log(`Server 1 running at http://localhost:${port}`);
    server.start();
});
